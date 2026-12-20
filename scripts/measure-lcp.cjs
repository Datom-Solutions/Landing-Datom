const { chromium } = require('playwright');

const URL = 'https://datom-solutions.pages.dev/';

async function measureLCP(rtt = 150) {
  const SLOW_4G_DOWNLOAD = 1600000; // 1.6 Mbps
  const SLOW_4G_UPLOAD = 750000; // 750 Kbps

  const browser = await chromium.launch({
    headless: true,
    args: ['--disable-gpu', '--no-sandbox', '--disable-setuid-sandbox'],
  });

  const context = await browser.newContext({
    viewport: { width: 412, height: 823, deviceScaleFactor: 1.75 },
    userAgent:
      'Mozilla/5.0 (Linux; Android 11; SM-A716B; SM-A716B Build/SP1A.210812.017; mobile) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
    deviceScaleFactor: 1.75,
    locale: 'en-US',
    timezoneId: 'America/New_York',
    extraHTTPHeaders: {
      'Sec-Ch-Ua': '"Chromium";v="120", "Not_A Brand";v="24"',
      'Sec-Ch-Ua-Mobile': '?1',
      'Sec-Ch-Ua-Platform': '"Android"',
    },
  });

  const page = await context.newPage();

  // Apply slow-4G network conditions via CDP
  const client = await page.context().newCDPSession(page);
  await client.send('Network.emulateNetworkConditions', {
    offline: false,
    downloadThroughput: SLOW_4G_DOWNLOAD,
    uploadThroughput: SLOW_4G_UPLOAD,
    latency: rtt,
  });

  // Apply CPU throttling (4x slowdown) to match Lighthouse
  await client.send('Emulation.setCPUThrottlingRate', { rate: 4 });

  // Capture performance entries
  const lcpEntries = [];
  const fcpEntries = [];
  const navigationEntries = [];
  const resourceEntries = [];
  const paintEntries = [];

  await page.exposeFunction('onLcpEntry', (entry) => {
    lcpEntries.push(entry);
  });
  await page.exposeFunction('onFcpEntry', (entry) => {
    fcpEntries.push(entry);
  });
  await page.exposeFunction('onNavigationEntry', (entry) => {
    navigationEntries.push(entry);
  });
  await page.exposeFunction('onResourceEntry', (entry) => {
    resourceEntries.push(entry);
  });
  await page.exposeFunction('onPaintEntry', (entry) => {
    paintEntries.push(entry);
  });

  await page.addInitScript(() => {
    const lcpObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const el = entry.element;
        window.onLcpEntry({
          startTime: entry.startTime,
          size: entry.size,
          element: el
            ? {
                tagName: el.tagName,
                className: el.className || '',
                id: el.id || '',
                textContent: el.textContent ? el.textContent.trim().slice(0, 80) : '',
                width: el.clientWidth,
                height: el.clientHeight,
              }
            : null,
        });
      }
    });
    lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });

    const fcpObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        window.onFcpEntry({ name: entry.name, startTime: entry.startTime });
      }
    });
    fcpObserver.observe({ type: 'first-contentful-paint', buffered: true });

    const navObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        window.onNavigationEntry({
          type: entry.type,
          startTime: entry.startTime,
          responseStart: entry.responseStart,
          responseEnd: entry.responseEnd,
          domContentLoadedEventEnd: entry.domContentLoadedEventEnd,
          loadEventEnd: entry.loadEventEnd,
          transferSize: entry.transferSize,
          decodedBodySize: entry.decodedBodySize,
        });
      }
    });
    navObserver.observe({ type: 'navigation', buffered: true });

    const resObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        window.onResourceEntry({
          name: entry.name,
          type: entry.initiatorType,
          startTime: entry.startTime,
          responseStart: entry.responseStart,
          responseEnd: entry.responseEnd,
          transferSize: entry.transferSize,
          decodedBodySize: entry.decodedBodySize,
        });
      }
    });
    resObserver.observe({ type: 'resource', buffered: true });

    const paintObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        window.onPaintEntry({ name: entry.name, startTime: entry.startTime });
      }
    });
    paintObserver.observe({ type: 'paint', buffered: true });
  });

  const navStart = Date.now();

  await page.goto(URL, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(3000);

  const navEnd = Date.now();
  const totalLoadTime = navEnd - navStart;

  const latestLcp = lcpEntries[lcpEntries.length - 1] || null;
  const latestFcp = fcpEntries[fcpEntries.length - 1] || null;
  const latestNav = navigationEntries[navigationEntries.length - 1] || null;

  let lcpBreakdown = null;
  if (latestLcp && latestNav) {
    const ttfb = latestNav.responseStart - latestNav.startTime;
    const resourceLoadDelay = latestLcp.startTime - latestNav.responseStart;

    lcpBreakdown = {
      ttfb: Math.round(ttfb),
      resourceLoadDelay: Math.round(resourceLoadDelay),
      totalLcp: Math.round(latestLcp.startTime),
    };
  }

  const keyResources = resourceEntries.filter((r) => {
    const name = r.name || '';
    return (
      name.includes('.css') ||
      name.includes('.js') ||
      name.includes('.woff2') ||
      name.includes('.woff') ||
      name.includes('.png') ||
      name.includes('.jpg') ||
      name.includes('.svg') ||
      name.includes('.webp') ||
      name.includes('.avif')
    );
  });

  await browser.close();

  return {
    rtt,
    url: URL,
    viewport: '412x823@1.75',
    network: `slow-4G (1.6Mbps down, 750Kbps up, ${rtt}ms RTT)`,
    cpu: '4x slowdown',
    totalLoadTime,
    lcp: latestLcp ? Math.round(latestLcp.startTime) : null,
    fcp: latestFcp ? Math.round(latestFcp.startTime) : null,
    lcpElement: latestLcp ? latestLcp.element : null,
    lcpBreakdown,
    navigationTiming: latestNav,
    keyResources: keyResources.slice(0, 20),
    resourceCount: resourceEntries.length,
    paintEntries: paintEntries.slice(0, 10),
  };
}

(async () => {
  // Measure with both RTT values
  const results = [];
  for (const rtt of [150, 562]) {
    const result = await measureLCP(rtt);
    results.push(result);
    console.log(`=== RTT ${rtt}ms ===`);
    console.log(JSON.stringify(result, null, 2));
    console.log('');
  }
})();

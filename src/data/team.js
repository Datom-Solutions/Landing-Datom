const toSvgDataUri = (svg) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;

export const LANYARD_STRAP_IMAGE = toSvgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" width="576" height="192" viewBox="0 0 576 192">
  <rect width="576" height="192" fill="#132136" />
  <line x1="0" y1="14" x2="576" y2="14" stroke="#3b86f7" stroke-opacity="0.45" stroke-width="4" stroke-dasharray="14 10" />
  <line x1="0" y1="178" x2="576" y2="178" stroke="#3b86f7" stroke-opacity="0.45" stroke-width="4" stroke-dasharray="14 10" />
  <rect x="132" y="84" width="24" height="24" rx="6" fill="#3b86f7" />
  <text x="316" y="100" fill="#e8f0ff" fill-opacity="0.92" font-family="system-ui, -apple-system, sans-serif" font-size="40" font-weight="700" letter-spacing="12" text-anchor="middle" dominant-baseline="middle">DATOM</text>
</svg>
`);

export const getTeamBadgeBack = (index) => {
  const code = `0${index + 1}`;
  return toSvgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1440" viewBox="0 0 1024 1440">
  <defs>
    <radialGradient id="glow" cx="50%" cy="44%" r="52%">
      <stop offset="0%" stop-color="#1d4ed8" stop-opacity="0.48" />
      <stop offset="55%" stop-color="#0d234a" stop-opacity="0.22" />
      <stop offset="100%" stop-color="#050912" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect width="1024" height="1440" fill="#050912" />
  <rect width="1024" height="1440" fill="url(#glow)" />
  <rect x="92" y="176" width="840" height="1148" rx="68" fill="none" stroke="#3b86f7" stroke-opacity="0.22" stroke-width="2" />
  <rect x="132" y="216" width="760" height="1068" rx="54" fill="none" stroke="#3b86f7" stroke-opacity="0.34" stroke-width="2" />
  <rect x="172" y="256" width="680" height="988" rx="42" fill="none" stroke="#6ea9fb" stroke-opacity="0.48" stroke-width="2.5" />
  <text x="230" y="338" fill="#a8c9ff" fill-opacity="0.85" font-family="ui-monospace, SFMono-Regular, monospace" font-size="22" letter-spacing="6">ENGINEERING PASS</text>
  <text x="794" y="338" fill="#6ea9fb" font-family="ui-monospace, SFMono-Regular, monospace" font-size="24" font-weight="600" letter-spacing="4" text-anchor="end">ID // ${code}</text>
  <g transform="translate(320 426) scale(8)">
    <ellipse cx="24" cy="24" rx="19" ry="7" transform="rotate(-30 24 24)" fill="none" stroke="#ffffff" stroke-width="1.65" stroke-opacity="0.92" />
    <ellipse cx="24" cy="24" rx="19" ry="7" transform="rotate(30 24 24)" fill="none" stroke="#ffffff" stroke-width="1.65" stroke-opacity="0.92" />
    <ellipse cx="24" cy="24" rx="19" ry="7" transform="rotate(90 24 24)" fill="none" stroke="#ffffff" stroke-width="1.65" stroke-opacity="0.92" />
    <circle cx="9" cy="15" r="2.2" fill="#3b86f7" />
    <circle cx="39" cy="33" r="2.2" fill="#3b86f7" />
    <circle cx="24" cy="5" r="2.2" fill="#ffffff" />
    <rect x="18" y="18" width="12" height="12" rx="3.5" fill="#3b86f7" />
  </g>
  <text x="512" y="896" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="68" font-weight="700" letter-spacing="16" text-anchor="middle">DATOM</text>
  <text x="512" y="958" fill="#a8c9ff" fill-opacity="0.85" font-family="ui-monospace, SFMono-Regular, monospace" font-size="24" letter-spacing="7" text-anchor="middle">TECHNOLOGY PARTNER</text>
  <line x1="230" y1="1122" x2="794" y2="1122" stroke="#3b86f7" stroke-opacity="0.32" stroke-width="2" />
  <text x="230" y="1174" fill="#a8c9ff" fill-opacity="0.7" font-family="ui-monospace, SFMono-Regular, monospace" font-size="20" letter-spacing="4">WORLDWIDE · REMOTE</text>
  <text x="794" y="1174" fill="#6ea9fb" font-family="ui-monospace, SFMono-Regular, monospace" font-size="20" letter-spacing="3" text-anchor="end">DATOM.SOLUTIONS</text>
</svg>
`);
};

export const TEAM_MEMBERS = [
  {
    id: 'baraa-hesham',
    nameKey: 't1_n',
    roleKey: 't1_r',
    initials: 'BH',
    photo: '/team/baraa-hesham.webp',
    imageWidth: 1080,
    imageHeight: 915,
  },
  {
    id: 'mahmoud-awaad',
    nameKey: 't2_n',
    roleKey: 't2_r',
    initials: 'MA',
    photo: '/team/mahmoud-awaad.webp',
    imageWidth: 1078,
    imageHeight: 859,
  },
  {
    id: 'mohab-raafat',
    nameKey: 't3_n',
    roleKey: 't3_r',
    initials: 'MR',
    photo: '/team/mohab-raafat.webp',
    imageWidth: 1080,
    imageHeight: 859,
  },
  {
    id: 'mohamed-ayman',
    nameKey: 't4_n',
    roleKey: 't4_r',
    initials: 'MA',
    photo: '/team/mohamed-ayman.webp',
    imageWidth: 1078,
    imageHeight: 844,
  },
];

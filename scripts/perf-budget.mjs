import fs from "node:fs";
import path from "node:path";

const dist = path.resolve("dist/client/assets");
if (!fs.existsSync(dist)) {
  console.error("No build found. Run npm run build first.");
  process.exit(1);
}

const files = fs.readdirSync(dist);
const size = (pattern) =>
  files
    .filter((f) => pattern.test(f))
    .reduce((total, f) => total + fs.statSync(path.join(dist, f)).size, 0);

const kb = (bytes) => Math.round(bytes / 1024);

const budgets = [
  { name: "entry JS (app + react + gsap)", actual: size(/^(index|react-vendor|gsap-vendor)-.*\.js$/), limit: 600 * 1024 },
  { name: "all JS (including lazy routes + three)", actual: size(/\.js$/), limit: 1200 * 1024 },
  { name: "entry CSS", actual: size(/index-.*\.css$/), limit: 120 * 1024 },
  { name: "fonts/images in bundle", actual: size(/\.(jpg|jpeg|png|webp|svg)$/), limit: 150 * 1024 },
  { name: "single asset", actual: Math.max(...files.map((f) => fs.statSync(path.join(dist, f)).size)), limit: 600 * 1024 },
];

let failed = false;
for (const budget of budgets) {
  const ok = budget.actual <= budget.limit;
  if (!ok) failed = true;
  console.log(
    `${ok ? "PASS" : "FAIL"}  ${budget.name}: ${kb(budget.actual)} KB / ${kb(budget.limit)} KB budget`
  );
}

process.exit(failed ? 1 : 0);

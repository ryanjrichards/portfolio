// Writes app/lib/page-dates.json: for each route without its own date, the day its content
// last changed, for <lastmod> in the sitemap. A route's content is its page (and layout) plus
// every file under app/ they import, followed transitively. Shared chrome (navbar, footer,
// animation wrappers) is left out, since a nav change doesn't change what a page says.
//
// Dates are git author dates, which GitHub's rebase merges keep. A file with uncommitted
// changes counts as changed today.
//
//   npm run dates            rewrite the file
//   npm run dates -- --check exit 1 if the file is out of date (run by the unit tests)
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const OUT = "app/lib/page-dates.json";

const ROUTES = {
  "/": ["app/page.tsx"],
  "/resume": ["app/resume/page.tsx", "app/resume/layout.tsx"],
  "/use-cases": ["app/use-cases/page.tsx"],
  "/certifications": ["app/certifications/page.tsx"],
  "/about": ["app/about/page.tsx"],
  "/contact": ["app/contact/page.tsx"],
  "/architecture": ["app/architecture/page.tsx"],
  "/mcp-evaluation-checklist": ["app/mcp-evaluation-checklist/page.tsx"],
  "/privacy": ["app/privacy/page.tsx"],
};

const CHROME = new Set(
  [
    "Navbar.tsx",
    "Footer.tsx",
    "ThemeToggle.tsx",
    "FadeIn.tsx",
    "ScrollToTop.tsx",
    "BrandLogo.tsx",
    "ConsentSettingsButton.tsx",
  ].map((name) => `app/components/${name}`)
);

function resolveImport(fromFile, spec) {
  const base = path.join(path.dirname(fromFile), spec);
  for (const candidate of [base, `${base}.ts`, `${base}.tsx`, `${base}.json`, path.join(base, "index.ts")]) {
    if (existsSync(path.join(root, candidate)) && /\.(tsx?|json)$/.test(candidate)) return candidate;
  }
  return null;
}

function routeFiles(entries) {
  const seen = new Set();
  const queue = [...entries];
  while (queue.length) {
    const file = queue.pop();
    if (seen.has(file) || CHROME.has(file)) continue;
    seen.add(file);
    if (file.endsWith(".json")) continue;
    const source = readFileSync(path.join(root, file), "utf8");
    for (const [, spec] of source.matchAll(/from\s+["'](\.{1,2}\/[^"']+)["']/g)) {
      const resolved = resolveImport(file, spec);
      if (resolved && resolved.startsWith("app/")) queue.push(resolved);
    }
  }
  return [...seen].sort();
}

const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();
const today = () => new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD, local time

function lastChanged(files) {
  if (git("status", "--porcelain", "--", ...files)) return today();
  return git("log", "-1", "--format=%as", "--", ...files);
}

const dates = Object.fromEntries(Object.entries(ROUTES).map(([route, entries]) => [route, lastChanged(routeFiles(entries))]));
const json = `${JSON.stringify(dates, null, 2)}\n`;

if (process.argv.includes("--check")) {
  const current = existsSync(path.join(root, OUT)) ? readFileSync(path.join(root, OUT), "utf8") : "";
  if (current !== json) {
    console.error(`${OUT} is out of date; run \`npm run dates\`. Expected:\n${json}`);
    process.exit(1);
  }
} else {
  writeFileSync(path.join(root, OUT), json);
  console.log(json);
}

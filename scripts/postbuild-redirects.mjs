/**
 * Generates static redirect stubs for consolidated URLs.
 *
 * The site is a Next.js static export on GitHub Pages, so server-side 301
 * rules are not available. A zero-second meta refresh is treated by Google as
 * a permanent redirect, and the canonical + noindex tags keep the stub itself
 * out of the index while passing users and signals to the target.
 *
 * Runs after `next build` and after postbuild-html.mjs.
 */
import fs from "fs";
import path from "path";

const OUT = path.resolve("out");
const SITE = "https://petreraducatalin.com";
const MAP = JSON.parse(
  fs.readFileSync(path.resolve("data/redirects.json"), "utf8")
);

if (!fs.existsSync(OUT)) {
  console.error("postbuild-redirects: out/ not found - did the export run?");
  process.exit(1);
}

function resolves(target) {
  const clean = target.replace(/^\/+/, "");
  return [
    path.join(OUT, clean, "index.html"),
    path.join(OUT, clean.replace(/\/$/, "") + ".html"),
  ].some((file) => fs.existsSync(file) && fs.statSync(file).isFile());
}

const problems = [];
let written = 0;
let overwritten = 0;

for (const [from, to] of Object.entries(MAP)) {
  if (from === to) {
    problems.push(`${from}: redirects to itself`);
    continue;
  }
  if (!resolves(to)) {
    problems.push(`${from}: target has no exported page (${to})`);
    continue;
  }

  const lang = from === "/ro/" || from.startsWith("/ro/") ? "ro" : "en";
  const dir = path.join(OUT, from.replace(/^\/|\/$/g, ""));
  const file = path.join(dir, "index.html");
  const existed = fs.existsSync(file);

  const html = `<!doctype html>
<html lang="${lang}" data-redirect="true">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="refresh" content="0; url=${to}">
<meta name="robots" content="noindex, follow">
<link rel="canonical" href="${SITE}${to}">
<title>Redirecting to ${to}</title>
<script>window.location.replace(${JSON.stringify(to)});</script>
</head>
<body>
<p>This page has moved to <a href="${to}">${to}</a>.</p>
</body>
</html>
`;

  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(file, html);
  written += 1;
  if (existed) overwritten += 1;
}

if (problems.length) {
  console.error("postbuild-redirects: problems");
  problems.forEach((p) => console.error("  - " + p));
  process.exit(1);
}

console.log(
  `postbuild-redirects: wrote ${written} redirect stubs (${overwritten} replaced generated pages)`
);

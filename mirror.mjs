// Keeps the two copies of The App Playbook in step.
//
//   node mirror.mjs
//
// 1. Copies PLAYBOOK.md (this folder holds the master copy) into the website, at src/assets/playbook/PLAYBOOK.md.
// 2. Builds the website, then turns its /playbook/ page into index.html here: the GitHub Pages copy at
//    https://inigo-code.github.io/app-playbook/. The assets the page uses are copied into assets/, the download and
//    copy buttons point at the PLAYBOOK.md next to it, and every other site link goes to https://inigo.co.in.
//    The canonical address stays https://inigo.co.in/playbook/, so search engines treat the website as the original.
//
// Then commit and push both repos. Needs Node 22+ and the website folder beside this one (../My Website).
import { execSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const site = resolve(here, "../My Website");
const SITE_URL = "https://inigo.co.in";

copyFileSync(join(here, "PLAYBOOK.md"), join(site, "src/assets/playbook/PLAYBOOK.md"));
execSync("npx @11ty/eleventy --quiet", { cwd: site, stdio: "inherit" });

let html = readFileSync(join(site, "_site/playbook/index.html"), "utf8");
// Clear the copied assets, but keep assets/readme: the README's own pictures, drawn by the website's social/playbook/render.mjs.
for (const d of existsSync(join(here, "assets")) ? readdirSync(join(here, "assets")) : []) {
  if (d !== "readme") rmSync(join(here, "assets", d), { recursive: true, force: true });
}

const local = new Set();
const keep = (p) => { local.add(p); return p.slice(1); };   // "/assets/x" → "assets/x"

// The file itself sits next to the page.
html = html.replaceAll('"/assets/playbook/PLAYBOOK.md"', '"PLAYBOOK.md"');
// Assets come along; every other root link goes to the website.
html = html.replace(/(src|href)="(\/[^"]*)"/g, (m, attr, p) => {
  if (p.startsWith("/assets/")) return `${attr}="${keep(p)}"`;
  return `${attr}="${SITE_URL}${p}"`;
});

for (const p of local) {
  const to = join(here, p);
  mkdirSync(dirname(to), { recursive: true });
  if (p.endsWith(".css")) {
    // Root links inside a stylesheet become relative to the stylesheet, and their files come along too.
    const depth = p.split("/").length - 2;
    const css = readFileSync(join(site, "src", p), "utf8").replace(/url\("?(\/assets\/[^")]+)"?\)/g, (m, u) => {
      const dest = join(here, u);
      mkdirSync(dirname(dest), { recursive: true });
      copyFileSync(join(site, "src", u), dest);
      return `url("${"../".repeat(depth)}${u.slice(1)}")`;
    });
    writeFileSync(to, css);
  } else {
    copyFileSync(join(site, "src", p), to);
  }
}

writeFileSync(join(here, "index.html"), html);
writeFileSync(join(here, ".nojekyll"), "");
console.log(`index.html written with ${local.size} assets; PLAYBOOK.md copied to the website.`);

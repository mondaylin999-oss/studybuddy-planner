import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const docsDir = path.join(root, "docs");
const distIndex = path.join(distDir, "index.html");
const staticApi = path.join(docsDir, "static-api.js");
const nojekyll = path.join(docsDir, ".nojekyll");

if (!fs.existsSync(distIndex)) {
  throw new Error("Frontend build missing. Run npm run build first.");
}
if (!fs.existsSync(staticApi)) {
  throw new Error("docs/static-api.js is missing.");
}
if (!fs.existsSync(nojekyll)) {
  throw new Error("docs/.nojekyll is missing.");
}

const assetsDir = path.join(docsDir, "assets");
fs.rmSync(assetsDir, { recursive: true, force: true });
fs.cpSync(path.join(distDir, "assets"), assetsDir, { recursive: true });

let html = fs.readFileSync(distIndex, "utf8");
if (!html.includes("./static-api.js")) {
  html = html.replace(
    /<script type="module"/,
    '<script src="./static-api.js"></script>\n    <script type="module"',
  );
}
if (!html.includes("./static-api.js")) {
  throw new Error("Could not inject static-api.js into docs/index.html.");
}

fs.writeFileSync(path.join(docsDir, "index.html"), html);
console.log("Synced GitHub Pages demo into docs/");

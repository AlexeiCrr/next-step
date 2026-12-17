// Builds export/index.html from export/src/index.src.html by inlining
// every {{img:<file>}} token as a base64 data URI from export/src/images/.
// Usage: node export/build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, extname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const mime = { ".png": "image/png", ".webp": "image/webp", ".jpg": "image/jpeg", ".jpeg": "image/jpeg" };
const cache = new Map();

const src = readFileSync(join(here, "src", "index.src.html"), "utf8");
const out = src.replace(/\{\{img:([\w.-]+)\}\}/g, (_, file) => {
  if (!cache.has(file)) {
    const type = mime[extname(file).toLowerCase()];
    if (!type) throw new Error(`Unsupported image type: ${file}`);
    const b64 = readFileSync(join(here, "src", "images", file)).toString("base64");
    cache.set(file, `data:${type};base64,${b64}`);
  }
  return cache.get(file);
});

writeFileSync(join(here, "index.html"), out);
console.log(`export/index.html written (${(out.length / 1024).toFixed(0)} KB, ${cache.size} images)`);

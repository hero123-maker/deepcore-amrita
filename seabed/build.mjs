import { build } from "esbuild";
import fs from "node:fs";
const result = await build({
  entryPoints: ["seabed/main.js"],
  bundle: true,
  minify: true,
  write: false,
  banner: {
    js: "/*! " + fs.readFileSync("node_modules/three/LICENSE", "utf8") + " */",
  },
});
const html =
  '<!doctype html><html><meta charset="utf-8"><title>AMRITA / HABITAT</title><link rel="icon" href="data:,"><body style="margin:0;overflow:hidden;background:#0c232c"><script>' +
  result.outputFiles[0].text +
  "</script></body></html>";
fs.mkdirSync("dist", { recursive: true });
for (const file of ["Habitat.html", "dist/index.html"])
  fs.writeFileSync(file, html);

import { build } from "esbuild";
import fs from "node:fs";
const result = await build({
  entryPoints: ["seabed/main.js"],
  bundle: true,
  loader: { ".mp3": "dataurl" },
  minify: true,
  write: false,
  banner: {
    js: "/*! " + fs.readFileSync("node_modules/three/LICENSE", "utf8") + " */",
  },
});
const html =
  '<!doctype html><html><meta charset="utf-8"><title>AMRITA / HABITAT</title><link rel="icon" href="data:,"><body style="margin:0;overflow:hidden;background:#0c232c"><script>' +
  `/* ${fs.readFileSync("seabed/type/OFL.txt", "utf8")} */
  const face=new FontFace("Barlow",Uint8Array.from(atob("${fs.readFileSync("seabed/type/barlow.woff2").toString("base64")}"),c=>c.charCodeAt(0)));
  document.fonts.add(face);
  face.load().catch(console.warn).then(()=>{` +
  result.outputFiles[0].text +
  "\n});" +
  "</script></body></html>";
fs.mkdirSync("dist", { recursive: true });
for (const file of ["Habitat.html", "dist/index.html"])
  fs.writeFileSync(file, html);

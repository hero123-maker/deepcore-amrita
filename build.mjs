import { build } from "esbuild";
import fs from "node:fs";
const result = await build({
  entryPoints: ["game.js"],
  bundle: true,
  minify: true,
  write: false,
  legalComments: "inline",
  banner: { js: "/*! "+fs.readFileSync("node_modules/three/LICENSE","utf8")+" */" },
});
fs.mkdirSync("dist", { recursive: true });
fs.writeFileSync(
  "dist/index.html",
  fs
    .readFileSync("index.html", "utf8")
    .replace(
      "<!--game-->",
      () => "<script>" + result.outputFiles[0].text + "</script>",
    ),
);

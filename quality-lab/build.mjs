import { build } from "esbuild";
await build({
  entryPoints: ["quality-lab/wall.js"],
  loader: { ".mp3": "dataurl" },
  bundle: true,
  minify: true,
  format: "esm",
  outfile: "quality-lab/wall.bundle.js",
});

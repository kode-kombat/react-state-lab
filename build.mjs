import { build } from "esbuild";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url)),
  out = path.resolve(here, "dist");
await fs.mkdir(out, { recursive: true });
await build({
  entryPoints: [path.join(here, "app.jsx")],
  bundle: true,
  define: { "process.env.NODE_ENV": '"development"' },
  outfile: path.join(out, "app.js"),
});
await fs.writeFile(
  path.join(out, "index.html"),
  '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>React state practice</title><style>body{font:17px/1.5 system-ui;margin:30px;background:#f0f0e9;color:#161715}main{max-width:1100px;margin:auto}.pair{display:grid;grid-template-columns:1fr 1fr;gap:20px}section{background:white;border:1px solid #aaa;padding:20px}label{display:block}input,button{font:inherit;margin:8px;padding:8px}output{display:block;font-size:32px}@media(max-width:700px){.pair{grid-template-columns:1fr}}</style><div id="root"></div><script src="/app.js"></script></html>',
);
console.log(out);

import http from "node:http";
import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
const root = new URL("./dist/", import.meta.url);
http
  .createServer(async (req, res) => {
    const file =
      req.url === "/" ? "index.html" : req.url === "/app.js" ? "app.js" : null;
    if (!file) {
      res.writeHead(404);
      res.end();
      return;
    }
    res.writeHead(200, {
      "Content-Type": file.endsWith(".js") ? "text/javascript" : "text/html",
    });
    res.end(await fs.readFile(new URL(file, root)));
  })
  .listen(54241, "127.0.0.1", () =>
    console.log("Proof lab: http://127.0.0.1:54241"),
  );

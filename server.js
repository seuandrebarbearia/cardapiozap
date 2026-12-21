const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const port = 5177;
const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".xml": "application/xml",
  ".txt": "text/plain"
};

http.createServer((request, response) => {
  let requestPath;
  try {
    requestPath = decodeURIComponent(request.url.split("?")[0]);
  } catch {
    response.writeHead(400).end();
    return;
  }
  const relativePath = requestPath.replace(/^\/+/, "") + (requestPath.endsWith("/") ? "index.html" : "");
  const filePath = path.resolve(root, relativePath);

  if (!filePath.startsWith(root + path.sep) || filePath.includes("\0")) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (error, content) => {
    if (error) {
      response.writeHead(404);
      response.end("Not found");
      return;
    }

    response.writeHead(200, {
      "Content-Type": contentTypes[path.extname(filePath)] || "application/octet-stream",
      "Cache-Control": "no-store, no-cache, must-revalidate",
      "Pragma": "no-cache",
      "Expires": "0"
    });
    response.end(content);
  });
}).listen(port, "127.0.0.1", () => {
  console.log(`Demo disponível em http://127.0.0.1:${port}`);
});

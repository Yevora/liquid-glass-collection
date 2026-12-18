"use strict";

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;
const port = Number(process.env.PORT) || 8080;
const host = process.env.HOST || "127.0.0.1";

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".md": "text/markdown; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".wasm": "application/wasm"
};

function send(res, status, body, type) {
  res.writeHead(status, { "Content-Type": type || "text/plain; charset=utf-8" });
  res.end(body);
}

const server = http.createServer((req, res) => {
  let urlPath;
  try {
    urlPath = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch {
    return send(res, 400, "Bad Request");
  }

  if (urlPath === "/") {
    res.writeHead(302, { Location: "/demo/" });
    return res.end();
  }

  let filePath = path.join(root, urlPath);
  if (!filePath.startsWith(root + path.sep)) {
    return send(res, 403, "Forbidden");
  }

  fs.stat(filePath, (err, stat) => {
    if (err) return send(res, 404, "Not Found");

    if (stat.isDirectory()) {
      if (!urlPath.endsWith("/")) {
        res.writeHead(302, { Location: urlPath + "/" });
        return res.end();
      }
      filePath = path.join(filePath, "index.html");
      return fs.stat(filePath, (err2, stat2) => {
        if (err2 || !stat2.isFile()) return send(res, 404, "Not Found");
        serve(req, res, filePath, stat2);
      });
    }

    serve(req, res, filePath, stat);
  });
});

function serve(req, res, filePath, stat) {
  const type = types[path.extname(filePath).toLowerCase()] || "application/octet-stream";
  const range = req.headers.range;
  const match = range && /^bytes=(\d*)-(\d*)$/.exec(range);

  if (match) {
    let start = match[1] === "" ? stat.size - Number(match[2]) : Number(match[1]);
    let end = match[1] === "" || match[2] === "" ? stat.size - 1 : Number(match[2]);
    start = Math.max(0, start);
    end = Math.min(end, stat.size - 1);
    if (start > end) {
      res.writeHead(416, { "Content-Range": `bytes */${stat.size}` });
      return res.end();
    }
    res.writeHead(206, {
      "Content-Type": type,
      "Content-Length": end - start + 1,
      "Content-Range": `bytes ${start}-${end}/${stat.size}`,
      "Accept-Ranges": "bytes"
    });
    if (req.method === "HEAD") return res.end();
    return fs.createReadStream(filePath, { start, end }).pipe(res);
  }

  res.writeHead(200, {
    "Content-Type": type,
    "Content-Length": stat.size,
    "Accept-Ranges": "bytes",
    "Cache-Control": "no-cache"
  });
  if (req.method === "HEAD") return res.end();
  fs.createReadStream(filePath).pipe(res);
}

server.listen(port, host, () => {
  console.log(`Liquid Glass Collection: http://${host}:${port}/demo/`);
});

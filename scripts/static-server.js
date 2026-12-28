const fs = require('fs');
const path = require('path');
const http = require('http');

const PORT = process.env.PORT || 3000;
const DIR = path.join(process.cwd(), 'out');

function getContentType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const types = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf',
    '.eot': 'application/vnd.ms-fontobject',
  };
  return types[ext] || 'application/octet-stream';
}

function serveFile(res, filePath, statusCode) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      // Fallback to 404.html
      const notFoundPath = path.join(DIR, '404.html');
      fs.readFile(notFoundPath, (err2, data2) => {
        res.writeHead(err2 ? 500 : 404, { 'Content-Type': 'text/html' });
        res.end(err2 ? 'Not Found' : data2);
      });
      return;
    }
    res.writeHead(statusCode, { 'Content-Type': getContentType(filePath) });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  let urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);

  // Normalize: / -> index.html, /about -> about.html
  if (urlPath === '/') {
    urlPath = '/index.html';
  } else if (!path.extname(urlPath)) {
    urlPath = urlPath + '.html';
  }

  const filePath = path.join(DIR, urlPath);

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      const notFoundPath = path.join(DIR, '404.html');
      serveFile(res, notFoundPath, 404);
      return;
    }
    serveFile(res, filePath, 200);
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Static server running at http://127.0.0.1:${PORT}/`);
});
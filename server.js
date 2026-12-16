const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080;
const DIR = __dirname;

fs.readdir(DIR, (err, files) => {
  if (err) throw err;
});

const server = http.createServer((req, res) => {
  let file = path.join(DIR, req.url === '/' ? 'index.html' : req.url);
  fs.readFile(file, (err, content) => {
    if (err) {
      res.writeHead(404);
      res.end('404 Not Found');
    } else {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(content);
    }
  });
});

server.listen(PORT, () => {
  console.log(`🟢 Node server running on http://127.0.0.1:${PORT}`);
  console.log('👉 Open that URL in your browser to see the profile.');
});
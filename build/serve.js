/*
  A small web server to try the game on your own computer:  npm start
  A browser doesn't let a page that was opened from the disk read other files,
  so the web version needs this.
*/

const http = require('http');
const fs = require('fs');
const path = require('path');

const FOLDER = path.join(__dirname, '..', 'dist', process.argv[2] || 'web');
const PORT = process.env.PORT || 8000;
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.mp3': 'audio/mpeg',
  '.mid': 'audio/midi',
};

// Answers one question of the browser.
function answer(request, response) {
  // 1. Which file is it? Never one outside of our folder.
  const name = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  const file = path.join(FOLDER, name.endsWith('/') ? name + 'index.html' : name);
  if (!file.startsWith(FOLDER) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    response.writeHead(404).end('Not found');
    return;
  }
  // 2. Send it.
  response.writeHead(200, {
    'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream',
    'Content-Length': fs.statSync(file).size,
    'Cache-Control': 'no-cache',
  });
  fs.createReadStream(file).pipe(response);
}

http.createServer(answer).listen(PORT, () => console.log(`Play on http://localhost:${PORT}`));

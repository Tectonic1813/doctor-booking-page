const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 8090;
const PUBLIC_DIR = __dirname;
const DATA_FILE = path.join(PUBLIC_DIR, 'hh-clinic-data.json');
const PARENT_DATA_FILE = path.join(path.dirname(PUBLIC_DIR), 'hh-clinic-data.json');

// Ensure hh-clinic-data.json exists in workspace
if (!fs.existsSync(DATA_FILE)) {
  try {
    if (fs.existsSync(PARENT_DATA_FILE)) {
      fs.copyFileSync(PARENT_DATA_FILE, DATA_FILE);
      console.log('Coordinated and copied hh-clinic-data.json from parent folder.');
    } else {
      // Fallback if parent file is not found
      fs.writeFileSync(DATA_FILE, '{}', 'utf8');
      console.log('Created empty hh-clinic-data.json.');
    }
  } catch (err) {
    console.error('Error initializing hh-clinic-data.json:', err);
  }
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.jsx': 'text/javascript', // Serve JSX as javascript so babel-standalone compiles it in-browser
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // Handle API GET
  if (req.method === 'GET' && req.url === '/api/data') {
    fs.readFile(DATA_FILE, 'utf8', (err, content) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Failed to read data file' }));
        return;
      }
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(content);
    });
    return;
  }

  // Handle API POST
  if (req.method === 'POST' && req.url === '/api/save') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        const parsed = JSON.parse(body);
        fs.writeFile(DATA_FILE, JSON.stringify(parsed, null, 2), 'utf8', (err) => {
          if (err) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Failed to write data file' }));
            return;
          }
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: true }));
        });
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid JSON payload' }));
      }
    });
    return;
  }

  // Handle file serving
  let reqUrl = decodeURIComponent(req.url.split('?')[0]); // Decode URL and strip query strings
  if (reqUrl === '/') {
    reqUrl = '/Dr. Monika - Booking site.html';
  } else if (reqUrl === '/admin') {
    // Redirect /admin → /admin/ so relative paths in admin HTML resolve correctly.
    // Without the slash, admin.css resolves to /admin.css (wrong) instead of /admin/admin.css.
    res.writeHead(301, { 'Location': '/admin/' });
    res.end();
    return;
  } else if (reqUrl === '/admin/') {
    reqUrl = '/admin/index.html';
  }

  const filePath = path.join(PUBLIC_DIR, reqUrl);
  
  // Prevent directory traversal attacks
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});

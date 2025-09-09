import { createServer } from 'http';
import { readFile, stat } from 'fs/promises';
import { join, extname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const publicDir = join(__dirname, 'dist', 'public');
const port = process.env.PORT || 5000;

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

// Build first
console.log('📦 Building static site...');
await import('child_process').then(({ execSync }) => {
  execSync('npm run build', { stdio: 'inherit' });
});

const server = createServer(async (req, res) => {
  try {
    let filePath = join(publicDir, req.url === '/' ? 'index.html' : req.url);
    
    // Try to serve the file
    try {
      await stat(filePath);
    } catch {
      // If file doesn't exist, serve index.html for SPA routing
      filePath = join(publicDir, 'index.html');
    }
    
    const content = await readFile(filePath);
    const ext = extname(filePath);
    const contentType = mimeTypes[ext] || 'text/plain';
    
    res.writeHead(200, { 
      'Content-Type': contentType,
      'Access-Control-Allow-Origin': '*'
    });
    res.end(content);
  } catch (error) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('File not found');
  }
});

server.listen(port, '0.0.0.0', () => {
  console.log(`✅ Static server running on port ${port}`);
  console.log('🎯 Your clickable button fix is now live!');
});
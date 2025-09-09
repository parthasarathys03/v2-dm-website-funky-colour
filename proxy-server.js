import { createServer } from 'http';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { readFile } from 'fs/promises';
import { join } from 'path';
import { spawn } from 'child_process';

const port = process.env.PORT || 5000;

// Start Vite on a different port
console.log('🚀 Starting Vite development server on port 5001...');
const viteProcess = spawn('npx', ['vite', '--host', 'localhost', '--port', '5001'], {
  stdio: 'pipe',
  shell: true
});

// Wait a moment for Vite to start
await new Promise(resolve => setTimeout(resolve, 3000));

// Create proxy server
const server = createServer((req, res) => {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // Proxy to local Vite server
  const proxyOptions = {
    target: 'http://localhost:5001',
    changeOrigin: true,
    ws: true,
    onError: (err, req, res) => {
      console.error('Proxy error:', err.message);
      res.writeHead(500);
      res.end('Proxy error');
    }
  };

  const proxy = createProxyMiddleware(proxyOptions);
  proxy(req, res);
});

// Handle WebSocket upgrades for hot reload
server.on('upgrade', (request, socket, head) => {
  const proxy = createProxyMiddleware({
    target: 'http://localhost:5001',
    changeOrigin: true,
    ws: true
  });
  
  if (proxy.upgrade) {
    proxy.upgrade(request, socket, head);
  }
});

server.listen(port, '0.0.0.0', () => {
  console.log(`🎉 Proxy server running on port ${port}`);
  console.log(`📡 Proxying to Vite server on port 5001`);
});

// Cleanup on exit
process.on('SIGINT', () => {
  viteProcess.kill('SIGINT');
  process.exit(0);
});
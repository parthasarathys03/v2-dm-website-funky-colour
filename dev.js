#!/usr/bin/env node

// Simple dev script to run Vite dev server
import { spawn } from 'child_process';

const viteProcess = spawn('npx', ['vite', '--host', '0.0.0.0', '--port', '5000'], {
  stdio: 'inherit',
  shell: true
});

viteProcess.on('close', (code) => {
  console.log(`Vite dev server exited with code ${code}`);
});

process.on('SIGINT', () => {
  viteProcess.kill('SIGINT');
  process.exit(0);
});
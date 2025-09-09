#!/usr/bin/env node

// Development server script
import { spawn } from 'child_process';

console.log('Starting development server...');

const viteProcess = spawn('npm', ['run', 'dev'], {
  stdio: 'inherit',
  shell: true
});

viteProcess.on('close', (code) => {
  console.log(`Development server exited with code ${code}`);
});

process.on('SIGINT', () => {
  viteProcess.kill('SIGINT');
  process.exit(0);
});
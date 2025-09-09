#!/usr/bin/env node

// Production startup script for deployment
// This script builds the application and starts it in production mode

import { execSync } from 'child_process';
import { existsSync } from 'fs';

console.log('🚀 Starting production deployment...');

try {
  // Build the application
  console.log('📦 Building application...');
  execSync('npm run build', { stdio: 'inherit' });
  
  // Verify build output exists
  if (!existsSync('./dist/index.js')) {
    throw new Error('Build failed: dist/index.js not found');
  }
  
  if (!existsSync('./dist/public/index.html')) {
    throw new Error('Build failed: dist/public/index.html not found');
  }
  
  console.log('✅ Build completed successfully');
  
  // Start production server
  console.log('🌟 Starting production server...');
  process.env.NODE_ENV = 'production';
  
  // Import and run the production server
  await import('./dist/index.js');
  
} catch (error) {
  console.error('❌ Production startup failed:', error.message);
  process.exit(1);
}
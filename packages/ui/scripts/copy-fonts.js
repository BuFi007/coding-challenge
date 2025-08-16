#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

function copyFonts() {
  const sourceDir = path.join(__dirname, '../public/assets/fonts');
  const appTargetDir = path.join(__dirname, '../../../apps/app/public/assets/fonts');
  const webTargetDir = path.join(__dirname, '../../../apps/web/public/assets/fonts');

  // Ensure target directories exist
  fs.mkdirSync(appTargetDir, { recursive: true });
  fs.mkdirSync(webTargetDir, { recursive: true });

  // Copy fonts to both apps efficiently
  copyRecursive(sourceDir, appTargetDir);
  copyRecursive(sourceDir, webTargetDir);
}

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);

  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    const files = fs.readdirSync(src);

    files.forEach(file => {
      copyRecursive(path.join(src, file), path.join(dest, file));
    });
  } else {
    // Only copy if source is newer or destination doesn't exist
    if (!fs.existsSync(dest) || fs.statSync(src).mtime > fs.statSync(dest).mtime) {
      fs.copyFileSync(src, dest);
    }
  }
}

// Run the copy function
copyFonts();

const fs = require('fs');
const path = require('path');

function searchFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      searchFiles(fullPath);
    } else if (entry.name.endsWith('.tsx')) {
      const content = fs.readFileSync(fullPath, 'utf8');
      if (content.includes('max-w-[1280px]') || content.includes('max-w-[1440px]') || content.includes('px-6 md:px-10')) {
        console.log('File needs alignment standardization:', fullPath);
      }
    }
  }
}

searchFiles(path.join(__dirname, 'src'));

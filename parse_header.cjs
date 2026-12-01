const fs = require('fs');

const html = fs.readFileSync('about_sample.html', 'utf8');

const headerMatch = html.match(/<header[\s\S]*?<\/header>/);
if (headerMatch) {
  console.log('=== FULL HEADER ===');
  console.log(headerMatch[0]);
}

// Also check the first section / hero of about page
const firstSection = html.match(/<main[\s\S]*?<\/section>/);
if (firstSection) {
  console.log('=== FIRST SECTION ===');
  console.log(firstSection[0].slice(0, 2000));
}

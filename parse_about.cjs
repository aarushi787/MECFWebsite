const fs = require('fs');

const html = fs.readFileSync('about_sample.html', 'utf8');

// Find header structure
const headerMatch = html.match(/<header[\s\S]*?<\/header>/);
if (headerMatch) {
  console.log('=== HEADER ===');
  console.log(headerMatch[0].slice(0, 1500));
}

// Find main container structure
const mainMatch = html.match(/<main[\s\S]*?>/);
console.log('=== MAIN TAG ===');
console.log(mainMatch ? mainMatch[0] : 'No main tag');

// Find sections and their classes
const sectionMatches = [...html.matchAll(/<(?:section|div)[^>]*class=["']([^"']*(?:max-w|mx-auto|px-)[^"']*)["'][^>]*>/g)].map(m => m[0]);
console.log('=== CONTAINERS ===');
console.log(sectionMatches.slice(0, 20));

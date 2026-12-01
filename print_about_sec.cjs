const fs = require('fs');

const html = fs.readFileSync('about_sample.html', 'utf8');

const sections = [...html.matchAll(/<section[\s\S]*?<\/section>/g)].map(m => m[0]);

console.log('=== SECTION 1 (HERO) ===');
console.log(sections[0]);

console.log('\n=== SECTION 2 (MANDATE) ===');
console.log(sections[1].slice(0, 3000));

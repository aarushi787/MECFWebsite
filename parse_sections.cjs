const fs = require('fs');

const html = fs.readFileSync('about_sample.html', 'utf8');

// List all section tags or main elements
const sections = [...html.matchAll(/<section[\s\S]*?<\/section>/g)].map(m => m[0]);
console.log('Total sections in about page:', sections.length);
sections.forEach((sec, idx) => {
  const h = sec.match(/<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/);
  console.log(`Section ${idx + 1}: ${h ? h[1].replace(/<[^>]+>/g, '').trim() : 'No heading'}`);
  const first200 = sec.replace(/\s+/g, ' ').slice(0, 300);
  console.log(`  Preview: ${first200}\n`);
});

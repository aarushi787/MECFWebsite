const fs = require('fs');

async function getHome() {
  const res = await fetch('https://mecf-website.vercel.app/');
  const html = await res.text();
  fs.writeFileSync('home_sample.html', html);

  const sections = [...html.matchAll(/<section[\s\S]*?<\/section>/g)].map(m => m[0]);
  console.log('Total sections in home page:', sections.length);
  sections.forEach((sec, idx) => {
    const h = sec.match(/<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/);
    console.log(`Home Section ${idx + 1}: ${h ? h[1].replace(/<[^>]+>/g, '').trim() : 'No heading'}`);
  });
}

getHome();

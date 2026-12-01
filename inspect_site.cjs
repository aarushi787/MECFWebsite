const fs = require('fs');

async function inspect() {
  const res = await fetch('https://mecf-website.vercel.app/about');
  const html = await res.text();
  fs.writeFileSync('about_sample.html', html);
  console.log('Saved about_sample.html, length:', html.length);
}

inspect();

// Builds www/ so the game works fully offline: compiles Tailwind and bundles the fonts.
const fs = require('fs');
const { execSync } = require('child_process');

fs.mkdirSync('www', { recursive: true });
let html = fs.readFileSync('src/index.html', 'utf8');

fs.writeFileSync('tw.css', '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n');
execSync('npx tailwindcss -i tw.css -o www/tailwind.css --content src/index.html --minify', { stdio: 'inherit' });

const links = [];
for (const [font, weights] of [['fredoka', [600, 700]], ['outfit', [500, 700, 900]]]) {
  fs.cpSync(`node_modules/@fontsource/${font}`, `www/fonts/${font}`, { recursive: true });
  for (const w of weights) links.push(`<link rel="stylesheet" href="fonts/${font}/${w}.css">`);
}

html = html
  .replace(/<script src="https:\/\/cdn\.tailwindcss\.com"><\/script>/, '')
  .replace(/<link[^>]+fonts\.(googleapis|gstatic)\.com[^>]*>\s*/g, '')
  .replace('<style>', `<link rel="stylesheet" href="tailwind.css">\n  ${links.join('\n  ')}\n  <style>`);

fs.writeFileSync('www/index.html', html);

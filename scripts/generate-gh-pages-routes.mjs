import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

const routes = [
  'about',
  '5g',
  '5g/privacy',
  'Coffee',
  'Coffee/privacy',
  'Jotter',
  'Jotter/privacy',
  'now-playing',
  'open-tab',
];

for (const route of routes) {
  const dir = path.join(distDir, route);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), indexHtml, 'utf8');
}

// GitHub Pages SPA fallback
fs.writeFileSync(path.join(distDir, '404.html'), indexHtml, 'utf8');

console.log(`Generated ${routes.length} static route entry points + 404.html for GitHub Pages.`);

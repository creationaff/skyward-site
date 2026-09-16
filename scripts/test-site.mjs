import { readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const required = [
  'index.html', 'status.html', 'privacy.html', 'terms.html', '404.html',
  'styles.css', 'script.js', 'robots.txt', 'sitemap.xml', 'site.webmanifest',
  'health.json', 'assets/skyward-cover.webp', 'assets/skyward-icon.webp',
  'assets/icon-512.png', 'assets/skyward-share.jpg', 'assets/skyward-gameplay.mp4',
  'assets/gameplay-flight.webp', 'assets/gameplay-combat.webp', 'assets/gameplay-suits.webp'
];

let checks = 0;
const assert = (condition, message) => {
  checks += 1;
  if (!condition) throw new Error(message);
};

for (const file of required) {
  const info = await stat(resolve(root, file));
  assert(info.isFile(), `${file} must be a file`);
  assert(info.size > 0, `${file} must not be empty`);
}

const pages = Object.fromEntries(await Promise.all(
  ['index.html', 'status.html', 'privacy.html', 'terms.html'].map(async (file) => [file, await readFile(resolve(root, file), 'utf8')])
));
const index = pages['index.html'];
assert(index.includes('<h1 id="hero-title">'), 'homepage needs one primary heading');
assert(index.includes('Skyward: Rift Rescue'), 'homepage needs the exact product name');
assert(index.includes('https://www.roblox.com/games/113942703885029/Skyward-Rift-Rescue'), 'homepage needs the official Roblox destination');
assert(index.includes('49 Robux') && index.includes('unavailable'), 'planned suit pricing must be clearly unavailable');
assert(!/Play now/i.test(index), 'private experience must not claim Play now');
assert(index.includes('application/ld+json'), 'homepage needs structured data');
assert(index.includes('og:image') && index.includes('twitter:card'), 'homepage needs share metadata');

for (const [file, html] of Object.entries(pages)) {
  assert((html.match(/<title>/g) || []).length === 1, `${file} needs one title`);
  assert(html.includes('creationaff.github.io/skyward-site'), `${file} needs the temporary canonical host`);
  assert(html.includes('creationvoiceaffirmations@gmail.com'), `${file} needs a support path`);
  for (const link of ['styles.css', 'script.js']) assert(html.includes(link), `${file} must load ${link}`);
}

const styles = await readFile(resolve(root, 'styles.css'), 'utf8');
assert(styles.includes('@media (max-width: 720px)'), 'mobile layout is required');
assert(styles.includes('prefers-reduced-motion'), 'reduced motion support is required');
assert(styles.includes('overflow-x: hidden'), 'horizontal overflow guard is required');

const health = JSON.parse(await readFile(resolve(root, 'health.json'), 'utf8'));
assert(health.ok === true, 'health marker must be healthy');
assert(health.roblox_public === false, 'health marker must preserve private Roblox state');
assert(health.suit_sales_enabled === false, 'health marker must preserve disabled sales state');

const manifest = JSON.parse(await readFile(resolve(root, 'site.webmanifest'), 'utf8'));
assert(manifest.name === 'Skyward: Rift Rescue', 'manifest needs exact product name');

console.log(`PASS ${checks} website checks`);

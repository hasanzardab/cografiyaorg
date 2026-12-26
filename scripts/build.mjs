import { readFile, writeFile, readdir, mkdir, access } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const run = promisify(execFile);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const walk = async (dir) => {
  const entries = await readdir(dir, { withFileTypes: true });
  const results = await Promise.all(
    entries.map(async (d) => {
      const full = path.join(dir, d.name);
      if (d.isDirectory()) {
        if (d.name === 'node_modules' || d.name === '.git') return [];
        return walk(full);
      }
      return [full];
    })
  );
  return results.flat();
};

const files = await walk(root);
const bin = path.join(root, 'node_modules', '.bin', 'tailwindcss');

await access(bin).catch(() => {
  throw new Error('Tailwind build üçün əvvəlcə npm install icra edin.');
});

await mkdir(path.join(root, 'css'), { recursive: true });

// 1. CSS-i build et
await run(
  bin,
  ['-c', 'tailwind.config.cjs', '-i', 'css/tailwind.input.css', '-o', 'css/tailwind.css', '--minify'],
  { cwd: root }
);

// 2. Bütün HTML-lərdə CDN-i build olunmuş CSS ilə əvəz et
let changed = 0;
for (const file of files.filter((f) => f.endsWith('.html'))) {
  let html = await readFile(file, 'utf8');
  const original = html;

  // CDN skriptini sil
  html = html.replace(
    /<script src="https:\/\/cdn\.tailwindcss\.com"><\/script>\s*/g,
    ''
  );
  // Köhnə config skriptini də sil (artıq lazım deyil)
  html = html.replace(
    /<script src="\/?js\/tailwind-config\.js"><\/script>\s*/g,
    ''
  );

  // Build olunmuş CSS-i əlavə et (əgər yoxdursa)
  if (!html.includes('/css/tailwind.css')) {
    html = html.replace(
      /(<link rel="stylesheet" href="css\/style\.css">)/,
      '<link rel="stylesheet" href="/css/tailwind.css">\n    $1'
    );
  }

  if (html !== original) {
    await writeFile(file, html);
    changed++;
  }
}

// 3. Service Worker versiyasını yenilə (cache busting)
const hash = createHash('sha256');
for (const file of files
  .filter(
    (f) =>
      /\.(html|js|css|json)$/.test(f) &&
      !f.includes('node_modules') &&
      !f.endsWith('service-worker.js') &&
      !f.endsWith('tailwind.css')
  )
  .sort()) {
  hash.update(path.relative(root, file));
  hash.update(await readFile(file));
}
const version = 'v-' + hash.digest('hex').slice(0, 12);

const swPath = path.join(root, 'service-worker.js');
let sw = await readFile(swPath, 'utf8');
sw = sw.replace(/const VERSION = .+?;/, `const VERSION = '${version}';`);

if (!sw.includes("'/css/tailwind.css'")) {
  sw = sw.replace(
    "  '/css/style.css',",
    "  '/css/style.css',\n  '/css/tailwind.css',"
  );
}
await writeFile(swPath, sw);

console.log(`Production build tamamlandı.`);
console.log(`- CSS: css/tailwind.css`);
console.log(`- ${changed} HTML faylı yeniləndi`);
console.log(`- Service worker: ${version}`);

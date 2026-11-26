import { readFile, writeFile, readdir, mkdir, access } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const run = promisify(execFile);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const walk = async dir => (await Promise.all((await readdir(dir,{withFileTypes:true})).map(async d => d.isDirectory() ? walk(path.join(dir,d.name)) : [path.join(dir,d.name)]))).flat();
const files = await walk(root);
const bin = path.join(root,'node_modules','.bin','tailwindcss');
await access(bin).catch(()=>{ throw new Error('Tailwind build üçün əvvəlcə npm install icra edin.'); });
await mkdir(path.join(root,'css'),{recursive:true});
await run(bin,['-c','tailwind.config.cjs','-i','css/tailwind.input.css','-o','css/tailwind.css','--minify'],{cwd:root});
// Switch pages to the compiled stylesheet only after it has been generated.
for (const file of files.filter(f=>f.endsWith('.html'))) {
  let html = await readFile(file,'utf8');
  html = html.replace('<script src="https://cdn.tailwindcss.com"></script>','<link rel="stylesheet" href="/css/tailwind.css">');
  await writeFile(file,html);
}
// Hash the deployable source so every build gets a new cache namespace.
const hash = createHash('sha256');
for (const file of files.filter(f=>/\.(html|js|css|json)$/.test(f) && !f.includes('node_modules') && !f.endsWith('service-worker.js') && !f.endsWith('tailwind.css')).sort()) {
  hash.update(path.relative(root,file)); hash.update(await readFile(file));
}
const version = 'v-' + hash.digest('hex').slice(0,12);
const swPath = path.join(root,'service-worker.js');
let sw = await readFile(swPath,'utf8');
sw = sw.replace(/const VERSION = .+?;/,`const VERSION = '${version}';`);
if (!sw.includes("'/css/tailwind.css'")) sw = sw.replace("  '/css/style.css',", "  '/css/style.css',\n  '/css/tailwind.css',");
await writeFile(swPath,sw);
console.log(`Production build tamamlandı. Service worker: ${version}`);

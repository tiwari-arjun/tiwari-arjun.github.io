// Copies the built site (dist/) to the repo root, which GitHub Pages serves.
// Usage (inside source/):  npm run publish   then commit + push the repo.
import { cpSync, readdirSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve('..');
const keep = new Set(['.git', 'source', '.gitignore']);
for (const name of readdirSync(root)) if (!keep.has(name)) rmSync(resolve(root, name), { recursive: true, force: true });
cpSync(resolve('dist'), root, { recursive: true });
writeFileSync(resolve(root, '.nojekyll'), '');
// Add the custom domain only once it is ready (see LAUNCH.md): rename CNAME.later to public/CNAME.
if (existsSync(resolve('public/CNAME'))) console.log('Custom domain file included.');
console.log('Published dist/ to repo root.');

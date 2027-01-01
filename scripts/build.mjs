// Builds the site into the folder GitHub Pages serves: the .html files and assets/
import { createHash } from 'node:crypto';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

await Promise.all([
  build({
    logLevel: 'warn',
    base: '/assets/',
    build: {
      outDir: 'assets',
      emptyOutDir: true,
      rollupOptions: {
        input: { main: 'src/main.jsx', style: 'src/styles/style.css' },
        output: { entryFileNames: '[name].js', chunkFileNames: '[name].js', assetFileNames: '[name][extname]' },
      },
    },
  }),
  build({ logLevel: 'warn', build: { ssr: 'src/render.jsx', outDir: '.cache/server', emptyOutDir: true, rollupOptions: { output: { entryFileNames: 'render.mjs' } } } }),
]);

// File names stay the same and the version changes with the content, so old cached pages never point to missing files
const versioned = async (file) => `/${file}?v=${createHash('sha256').update(await readFile(file)).digest('hex').slice(0, 8)}`;
const files = { styles: await versioned('assets/style.css'), script: await versioned('assets/main.js') };

const { pages, renderPage } = await import(pathToFileURL('.cache/server/render.mjs').href);
await rm('workflows', { recursive: true, force: true });
for (const page of pages) {
  await mkdir(dirname(page.file), { recursive: true });
  await writeFile(page.file, renderPage(page, files));
}
console.log(`Built ${pages.length} pages`);

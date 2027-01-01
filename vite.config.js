import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// While developing, pages are rendered from src/ and not from the built .html files
const livePages = {
  name: 'live-pages',
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      const { pathname } = new URL(req.url, 'http://localhost');
      try {
        const { findPage, renderPage } = await server.ssrLoadModule('/src/render.jsx');
        const page = findPage(pathname);
        if (!page) return next();
        const html = renderPage(page, { styles: '/src/styles/style.css', script: '/src/main.jsx' });
        res.setHeader('Content-Type', 'text/html');
        res.end(await server.transformIndexHtml(pathname, html));
      } catch (error) {
        next(error);
      }
    });
  },
};

export default defineConfig({ plugins: [react(), livePages], appType: 'custom', publicDir: false });

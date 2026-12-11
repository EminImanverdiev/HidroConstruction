import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const MIME_TYPES = {
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.pdf': 'application/pdf',
};

/**
 * Serves root `assets/` during dev and copies it to `dist/assets/` during build,
 * so existing local photos, logos, and videos work seamlessly without moving files.
 */
function serveRootAssetsPlugin() {
  const rootAssetsDir = path.resolve(__dirname, 'assets');

  return {
    name: 'serve-root-assets',
    configureServer(server) {
      server.middlewares.use('/assets', (req, res, next) => {
        const cleanUrl = (req.url || '/').split('?')[0];
        const decoded = decodeURIComponent(cleanUrl).replace(/^\/+/, '');
        const filePath = path.resolve(rootAssetsDir, decoded);

        if (!filePath.startsWith(rootAssetsDir)) {
          res.statusCode = 403;
          res.end('Forbidden');
          return;
        }

        if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
          const ext = path.extname(filePath).toLowerCase();
          res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
          res.setHeader('Cache-Control', 'public, max-age=3600');
          fs.createReadStream(filePath).pipe(res);
          return;
        }

        res.statusCode = 404;
        res.end('Not found');
      });
    },
    closeBundle() {
      const distAssetsDir = path.resolve(__dirname, 'dist', 'assets');
      if (fs.existsSync(rootAssetsDir)) {
        fs.cpSync(rootAssetsDir, distAssetsDir, { recursive: true, force: true });
      }
    },
  };
}

/**
 * Ensures SPA routes always load React's index.html instead of any legacy
 * root static *.html files (e.g. elaqe.html, haqqimizda.html) during dev.
 */
function spaRewritePlugin() {
  const spaRoutes = new Set([
    '/haqqimizda',
    '/xidmetler',
    '/layiheler',
    '/layihe',
    '/vakansiyalar',
    '/elaqe',
    '/musabiqeler',
    '/yenilikler',
    '/haqqimizda.html',
    '/xidmetler.html',
    '/layiheler.html',
    '/layihe.html',
    '/musabiqeler.html',
    '/vakansiyalar.html',
    '/yenilikler.html',
    '/elaqe.html',
  ]);

  return {
    name: 'spa-route-rewrite',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url) {
          const [pathname, query] = req.url.split('?');
          if (spaRoutes.has(pathname) || pathname.startsWith('/layihe/')) {
            req.url = '/index.html' + (query ? `?${query}` : '');
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [spaRewritePlugin(), react(), serveRootAssetsPlugin()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
  },
  server: {
    port: 5173,
    open: false,
  },
});

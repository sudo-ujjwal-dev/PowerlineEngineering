import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { processQuotationSubmission } from './api/quotation';

/**
 * Serves `/api/quotation` locally during `vite dev` and `vite preview`
 * using the exact same validation, rate limiting, and Local Test Mode logic
 * as the Vercel serverless function.
 */
function localQuotationApiPlugin(): Plugin {
  const attachMiddleware = (middlewares: {
    use: (path: string, fn: (req: any, res: any, next: () => void) => void) => void;
  }) => {
    middlewares.use('/api/quotation', (req, res, next) => {
      if (!req.url || (req.url !== '/' && !req.url.startsWith('/?'))) {
        next();
        return;
      }

      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      res.setHeader('X-Content-Type-Options', 'nosniff');

      if (req.method !== 'POST') {
        res.statusCode = 405;
        res.setHeader('Allow', 'POST');
        res.end(JSON.stringify({ ok: false, error: 'Method not allowed.' }));
        return;
      }

      let raw = '';
      let aborted = false;
      req.on('data', (chunk: Buffer) => {
        raw += chunk.toString('utf8');
        if (raw.length > 25000) {
          aborted = true;
          res.statusCode = 413;
          res.end(JSON.stringify({ ok: false, error: 'Request payload is too large.' }));
          req.destroy();
        }
      });

      req.on('end', async () => {
        if (aborted) return;
        let parsed: unknown;
        try {
          parsed = raw ? JSON.parse(raw) : {};
        } catch {
          res.statusCode = 400;
          res.end(JSON.stringify({ ok: false, error: 'Invalid JSON request body.' }));
          return;
        }

        const ip = req.socket?.remoteAddress || '127.0.0.1';
        const result = await processQuotationSubmission(parsed, ip);
        if (result.headers) {
          for (const [k, v] of Object.entries(result.headers)) {
            res.setHeader(k, v);
          }
        }
        res.statusCode = result.status;
        res.end(JSON.stringify(result.payload));
      });
    });
  };

  return {
    name: 'local-quotation-api',
    configureServer(server) {
      attachMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localQuotationApiPlugin()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});

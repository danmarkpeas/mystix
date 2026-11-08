import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import {
  INITIAL_BOX_EDITION,
  INITIAL_DEMO_PRODUCTS,
  INITIAL_PACKED_BOXES,
  PRELAUNCH_COMPLIANCE_CHECKLIST,
} from './src/data/mystixCatalogData';
import { validateBoxConfigurationValue } from './src/server/validationSchemas';
import { checkPinCodeServiceability } from './src/server/adapters';

function mystixBackendPlugin(): Plugin {
  const configureMiddleware = (middlewares: any) => {
    middlewares.use((req: any, res: any, next: any) => {
      // Apply Security Headers globally
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('X-Frame-Options', 'DENY');
      res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
      res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');

      if (!req.url?.startsWith('/api/')) {
        return next();
      }

      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      const url = new URL(req.url, 'http://localhost:5173');

      if (url.pathname === '/api/health' && req.method === 'GET') {
        res.statusCode = 200;
        res.end(
          JSON.stringify({
            status: 'ok',
            service: 'MYSTIX E-Commerce Engine',
            monetaryCheckoutEnabled: false,
            testSimulatorEnabled: true,
            guaranteedMinValueInr: 1999,
            timestamp: new Date().toISOString(),
          })
        );
        return;
      }

      if (url.pathname === '/api/boxes' && req.method === 'GET') {
        res.statusCode = 200;
        res.end(
          JSON.stringify({
            edition: INITIAL_BOX_EDITION,
            packedBoxesSample: INITIAL_PACKED_BOXES,
            complianceChecklist: PRELAUNCH_COMPLIANCE_CHECKLIST,
          })
        );
        return;
      }

      if (url.pathname === '/api/products' && req.method === 'GET') {
        const category = url.searchParams.get('category');
        const q = url.searchParams.get('q')?.toLowerCase() || '';
        const filtered = INITIAL_DEMO_PRODUCTS.filter((p) => {
          const matchCategory = !category || category === 'All' || p.category === category;
          const matchQuery =
            !q ||
            p.name.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q);
          return matchCategory && matchQuery;
        });
        res.statusCode = 200;
        res.end(JSON.stringify({ products: filtered, total: filtered.length }));
        return;
      }

      if (url.pathname === '/api/serviceability' && req.method === 'GET') {
        const pin = url.searchParams.get('pin') || '';
        const result = checkPinCodeServiceability(pin);
        res.statusCode = 200;
        res.end(JSON.stringify(result));
        return;
      }

      if (url.pathname === '/api/fulfillment/validate' && req.method === 'POST') {
        let body = '';
        req.on('data', (chunk: any) => {
          body += chunk;
        });
        req.on('end', () => {
          try {
            const parsed = JSON.parse(body || '{}');
            const validation = validateBoxConfigurationValue(
              parsed.items || [],
              parsed.minimumRequiredInr || 1999
            );
            res.statusCode = validation.valid ? 200 : 422;
            res.end(JSON.stringify(validation));
          } catch {
            res.statusCode = 400;
            res.end(JSON.stringify({ valid: false, errors: ['Malformed JSON payload'] }));
          }
        });
        return;
      }

      if (url.pathname === '/api/webhooks/payment' && req.method === 'POST') {
        const sig = req.headers['x-mystix-webhook-signature'];
        if (!sig || sig !== 'mystix-test-webhook-sig-verified') {
          res.statusCode = 401;
          res.end(
            JSON.stringify({
              ok: false,
              error: 'Unauthorized: Missing or invalid webhook HMAC signature.',
            })
          );
          return;
        }
        res.statusCode = 200;
        res.end(
          JSON.stringify({
            ok: true,
            mode: 'TEST_SIMULATOR',
            message: 'Webhook signature verified; monetary capture remains disabled until approval.',
          })
        );
        return;
      }

      res.statusCode = 404;
      res.end(JSON.stringify({ error: 'API route not found' }));
    });
  };

  return {
    name: 'mystix-backend-api-middleware',
    configureServer(server) {
      configureMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      configureMiddleware(server.middlewares);
    },
  };
}

export default defineConfig({
  plugins: [react(), mystixBackendPlugin()],
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          motion: ['framer-motion', 'gsap'],
        },
      },
    },
  },
});

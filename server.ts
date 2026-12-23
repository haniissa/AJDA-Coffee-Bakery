import { createServer } from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getRequestListener } from '@hono/node-server';
import { Hono } from 'hono';
import { CATEGORY_IDS, MENU_ITEMS, STORE_META, type BagEntry, type Language, type MenuCategory } from './src/data/catalog.ts';
import { buildOrderPreview } from './src/lib/order.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isProduction = process.env.NODE_ENV === 'production';
const port = Number(process.env.PORT) || 3000;
const distDir = path.resolve(__dirname, 'dist');

const app = new Hono();

app.get('/api/health', (c) => {
  return c.json({ ok: true, service: 'ajda-coffee-bakery', mode: 'hono' });
});

app.get('/api/store', (c) => {
  return c.json({ store: STORE_META });
});

app.get('/api/menu', (c) => {
  const catParam = c.req.query('cat');
  if (catParam) {
    if (!CATEGORY_IDS.includes(catParam as MenuCategory)) {
      return c.json({ error: 'Invalid category', validCategories: CATEGORY_IDS }, 400);
    }
    return c.json({
      items: MENU_ITEMS.filter((item) => item.cat === catParam),
      categories: CATEGORY_IDS,
    });
  }
  return c.json({ items: MENU_ITEMS, categories: CATEGORY_IDS });
});

app.post('/api/orders/preview', async (c) => {
  let body: unknown;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: 'Invalid JSON request body' }, 400);
  }

  const payload = body as { items?: unknown; lang?: unknown; note?: unknown };
  const rawItems = Array.isArray(payload?.items) ? payload.items : [];
  const entries: BagEntry[] = rawItems
    .filter(
      (entry): entry is { id: string; qty: number } =>
        Boolean(entry) &&
        typeof (entry as { id?: unknown }).id === 'string' &&
        Number.isFinite(Number((entry as { qty?: unknown }).qty)),
    )
    .slice(0, 50)
    .map((entry) => ({
      id: entry.id,
      qty: Math.max(0, Math.min(99, Math.floor(Number(entry.qty)))),
    }));

  const lang: Language = payload?.lang === 'ar' ? 'ar' : 'en';
  const note = typeof payload?.note === 'string' ? payload.note.slice(0, 240) : '';

  const preview = buildOrderPreview(entries, lang, note, MENU_ITEMS);
  return c.json(preview);
});

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
};

function serveProductionStatic(urlPath: string, res: import('node:http').ServerResponse): boolean {
  const cleanPath = decodeURIComponent(urlPath.split('?')[0] || '/');
  const relative = cleanPath === '/' ? 'index.html' : cleanPath.replace(/^\/+/, '');
  const resolved = path.resolve(distDir, relative);

  if (!resolved.startsWith(distDir + path.sep) && resolved !== distDir) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return true;
  }

  let targetFile = resolved;
  if (!fs.existsSync(targetFile) || fs.statSync(targetFile).isDirectory()) {
    targetFile = path.resolve(distDir, 'index.html');
  }

  if (!fs.existsSync(targetFile)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Build not found. Run npm run build first.');
    return true;
  }

  const ext = path.extname(targetFile).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
  });
  fs.createReadStream(targetFile).pipe(res);
  return true;
}

const honoListener = getRequestListener(app.fetch);

async function start() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });

    const server = createServer((req, res) => {
      const reqUrl = req.url || '/';
      if (reqUrl.startsWith('/api/')) {
        void honoListener(req, res);
        return;
      }
      vite.middlewares(req, res, () => {
        res.statusCode = 404;
        res.end('Not found');
      });
    });

    server.listen(port, '0.0.0.0', () => {
      console.log(`AJDA HonoJS + Vite dev server running at http://localhost:${port}`);
    });
    return;
  }

  const server = createServer((req, res) => {
    const reqUrl = req.url || '/';
    if (reqUrl.startsWith('/api/')) {
      void honoListener(req, res);
      return;
    }
    serveProductionStatic(reqUrl, res);
  });

  server.listen(port, '0.0.0.0', () => {
    console.log(`AJDA HonoJS server running at http://localhost:${port}`);
  });
}

void start();

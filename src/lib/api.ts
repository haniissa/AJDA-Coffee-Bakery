import { MENU_ITEMS, STORE_META, type BagEntry, type Language, type MenuCategory, type MenuItem, type StoreMeta } from '../data/catalog.ts';
import { buildOrderPreview, type OrderPreview } from './order.ts';

export type DataSourceMode = 'hono-api' | 'static-bundle';

export interface CatalogResponse {
  store: StoreMeta;
  items: MenuItem[];
  source: DataSourceMode;
}

const API_BASE = './api';

export async function fetchStoreCatalog(category?: MenuCategory): Promise<CatalogResponse> {
  try {
    const [storeRes, menuRes] = await Promise.all([
      fetch(`${API_BASE}/store`, { headers: { Accept: 'application/json' } }),
      fetch(`${API_BASE}/menu${category ? `?cat=${encodeURIComponent(category)}` : ''}`, {
        headers: { Accept: 'application/json' },
      }),
    ]);

    if (!storeRes.ok || !menuRes.ok) {
      throw new Error('Static host fallback');
    }

    const storeType = storeRes.headers.get('content-type') || '';
    const menuType = menuRes.headers.get('content-type') || '';
    if (!storeType.includes('application/json') || !menuType.includes('application/json')) {
      throw new Error('Non-JSON static host response');
    }

    const storeJson = (await storeRes.json()) as { store: StoreMeta };
    const menuJson = (await menuRes.json()) as { items: MenuItem[] };

    if (!storeJson.store || !Array.isArray(menuJson.items)) {
      throw new Error('Invalid API payload');
    }

    return {
      store: storeJson.store,
      items: menuJson.items,
      source: 'hono-api',
    };
  } catch {
    return {
      store: STORE_META,
      items: category ? MENU_ITEMS.filter((item) => item.cat === category) : MENU_ITEMS,
      source: 'static-bundle',
    };
  }
}

export async function requestOrderPreview(
  entries: BagEntry[],
  lang: Language,
  note: string,
  catalog: MenuItem[],
): Promise<OrderPreview> {
  try {
    const res = await fetch(`${API_BASE}/orders/preview`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ items: entries, lang, note }),
    });

    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      throw new Error('Fallback to local preview');
    }

    const data = (await res.json()) as OrderPreview;
    if (!Array.isArray(data.lines) || typeof data.whatsappUrl !== 'string') {
      throw new Error('Invalid preview payload');
    }

    return data;
  } catch {
    return buildOrderPreview(entries, lang, note, catalog);
  }
}

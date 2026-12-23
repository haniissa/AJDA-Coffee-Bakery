import { MENU_ITEMS, STORE_META, type BagEntry, type Language, type MenuItem } from '../data/catalog.ts';

export interface PricedBagLine {
  item: MenuItem;
  qty: number;
  lineTotal: number;
}

export interface OrderPreview {
  lines: PricedBagLine[];
  totalQty: number;
  subtotal: number;
  estimatedEtaMinutes: number;
  whatsappUrl: string;
  formattedSummary: string;
}

export function buildOrderPreview(
  entries: BagEntry[],
  lang: Language,
  note = '',
  catalog: MenuItem[] = MENU_ITEMS,
): OrderPreview {
  const itemMap = new Map(catalog.map((item) => [item.id, item]));
  const normalized = new Map<string, number>();

  for (const entry of entries) {
    if (!entry || typeof entry.id !== 'string') continue;
    const qty = Math.max(0, Math.min(99, Math.floor(Number(entry.qty) || 0)));
    if (qty <= 0 || !itemMap.has(entry.id)) continue;
    normalized.set(entry.id, (normalized.get(entry.id) ?? 0) + qty);
  }

  const lines: PricedBagLine[] = [];
  let totalQty = 0;
  let subtotal = 0;

  for (const [id, qty] of normalized.entries()) {
    const item = itemMap.get(id);
    if (!item) continue;
    const lineTotal = Number((item.price * qty).toFixed(2));
    lines.push({ item, qty, lineTotal });
    totalQty += qty;
    subtotal = Number((subtotal + lineTotal).toFixed(2));
  }

  const trimmedNote = note.trim().slice(0, 240);
  const currency = lang === 'ar' ? STORE_META.currencyAr : STORE_META.currencyEn;
  const header = lang === 'ar' ? 'طلب أجدا:' : 'AJDA Order:';
  const totalLabel = lang === 'ar' ? 'المجموع:' : 'Total:';
  const noteLabel = lang === 'ar' ? 'ملاحظة:' : 'Note:';

  const messageLines =
    lines.length > 0
      ? [
          header,
          ...lines.map(
            (line) =>
              `${line.qty}x ${lang === 'ar' ? line.item.nameAr : line.item.nameEn} (${line.lineTotal.toFixed(2)} ${currency})`,
          ),
          `${totalLabel} ${subtotal.toFixed(2)} ${currency}`,
          ...(trimmedNote ? [`${noteLabel} ${trimmedNote}`] : []),
        ]
      : [lang === 'ar' ? 'مرحباً أجدا، أود الاستفسار عن الطلب.' : 'Hello AJDA, I would like to place an order.'];

  const formattedSummary = messageLines.join('\n');
  const whatsappUrl = `${STORE_META.whatsappBase}?text=${encodeURIComponent(formattedSummary)}`;

  return {
    lines,
    totalQty,
    subtotal,
    estimatedEtaMinutes: STORE_META.avgDeliveryMin,
    whatsappUrl,
    formattedSummary,
  };
}

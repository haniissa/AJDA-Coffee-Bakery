import { useEffect } from 'react';
import { Minus, Plus, Send, ShoppingBag, Trash2, X } from 'lucide-react';
import type { Language, StoreMeta } from '../data/catalog.ts';
import type { CopyDictionary } from '../data/i18n.ts';
import type { OrderPreview } from '../lib/order.ts';

interface BagDrawerProps {
  isOpen: boolean;
  t: CopyDictionary;
  lang: Language;
  store: StoreMeta;
  preview: OrderPreview;
  note: string;
  onChangeNote: (note: string) => void;
  onChangeQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearBag: () => void;
  onClose: () => void;
}

export function BagDrawer({
  isOpen,
  t,
  lang,
  store,
  preview,
  note,
  onChangeNote,
  onChangeQty,
  onRemoveItem,
  onClearBag,
  onClose,
}: BagDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ajda-drawer-title"
      className="fixed inset-0 z-50 flex flex-col justify-end sm:flex-row sm:justify-end"
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        className="absolute inset-0 bg-neutral/60 backdrop-blur-[2px]"
      />

      <aside className="relative w-full sm:max-w-md bg-surface-card text-base-content sm:h-full max-h-[88vh] sm:max-h-full rounded-t-2xl sm:rounded-none border-t sm:border-t-0 sm:border-s border-hairline shadow-2xl flex flex-col">
        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-hairline shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <ShoppingBag className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
            <h2
              id="ajda-drawer-title"
              className="font-display text-xl font-bold text-base-content truncate"
            >
              {t.drawerTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.drawerClose}
            className="btn btn-sm btn-square h-10 w-10 min-h-10 rounded-lg bg-surface-soft border border-hairline text-base-content hover:bg-base-200 shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-3">
          {preview.lines.length === 0 ? (
            <div className="py-12 px-4 text-center flex flex-col items-center gap-3 text-ink-muted">
              <ShoppingBag className="w-10 h-10 opacity-40" aria-hidden="true" />
              <p className="text-sm leading-relaxed max-w-xs">{t.drawerEmpty}</p>
            </div>
          ) : (
            <>
              {preview.lines.map(({ item, qty, lineTotal }) => (
                <div
                  key={item.id}
                  className="rounded-xl bg-surface-soft border border-hairline p-3.5 flex items-center justify-between gap-3"
                >
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="font-semibold text-sm text-base-content leading-snug">
                      {lang === 'ar' ? item.nameAr : item.nameEn}
                    </span>
                    <span className="font-mono text-xs font-bold text-primary tabular-nums">
                      {lineTotal.toFixed(2)} {t.currency}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onChangeQty(item.id, -1)}
                      aria-label={`Decrease ${item.nameEn}`}
                      className="btn btn-xs btn-square h-8 w-8 min-h-8 rounded-lg bg-surface-card border border-hairline text-base-content hover:bg-base-200"
                    >
                      <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <span className="font-mono text-sm font-bold min-w-6 text-center tabular-nums">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onChangeQty(item.id, 1)}
                      aria-label={`Increase ${item.nameEn}`}
                      className="btn btn-xs btn-square h-8 w-8 min-h-8 rounded-lg bg-surface-card border border-hairline text-base-content hover:bg-base-200"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      aria-label={t.drawerRemove}
                      className="btn btn-xs btn-square h-8 w-8 min-h-8 rounded-lg btn-ghost text-ink-muted hover:text-error"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}

              <div className="pt-2 flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="delivery-note"
                    className="text-xs font-semibold text-ink-muted"
                  >
                    {t.drawerNoteLabel}
                  </label>
                  <button
                    type="button"
                    onClick={onClearBag}
                    className="text-xs font-medium text-secondary hover:underline underline-offset-2 cursor-pointer"
                  >
                    {t.drawerClear}
                  </button>
                </div>
                <textarea
                  id="delivery-note"
                  rows={2}
                  value={note}
                  maxLength={240}
                  onChange={(e) => onChangeNote(e.target.value)}
                  placeholder={t.drawerNotePlaceholder}
                  className="textarea textarea-bordered w-full bg-surface-soft border-hairline text-sm text-base-content placeholder:text-ink-muted/70 rounded-xl focus:outline-primary"
                />
              </div>
            </>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="px-5 py-4 border-t border-hairline bg-surface-card shrink-0 flex flex-col gap-3">
          <div className="flex items-center justify-between text-xs text-ink-muted">
            <span>{t.estimatedEtaLabel}</span>
            <span className="font-mono font-bold text-base-content tabular-nums">
              {t.estimatedEtaValue}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-base font-bold text-base-content">{t.drawerTotal}</span>
            <span className="font-mono text-lg font-bold text-primary tabular-nums">
              {preview.subtotal.toFixed(2)} {t.currency}
            </span>
          </div>

          <p className="text-xs text-ink-muted">{t.deliverySummaryNote}</p>

          <a
            href={preview.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary w-full h-12 min-h-12 rounded-xl gap-2 font-semibold"
          >
            <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.sendWhatsapp}</span>
          </a>

          <a
            href={store.talabatUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn w-full h-11 min-h-11 rounded-xl bg-surface-soft border border-hairline text-base-content hover:bg-base-200 font-semibold"
          >
            <span>{t.ctaTalabat}</span>
          </a>
        </div>
      </aside>
    </div>
  );
}

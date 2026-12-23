import { Send, ShoppingBag } from 'lucide-react';
import type { CopyDictionary } from '../data/i18n.ts';

interface StickyOrderBarProps {
  t: CopyDictionary;
  totalQty: number;
  subtotal: number;
  whatsappUrl: string;
  onOpenBag: () => void;
}

export function StickyOrderBar({
  t,
  totalQty,
  subtotal,
  whatsappUrl,
  onOpenBag,
}: StickyOrderBarProps) {
  const countLabel = `${totalQty} ${totalQty === 1 ? t.itemWord : t.itemsWord}`;

  return (
    <div className="fixed bottom-3 inset-x-0 z-40 px-3 sm:px-4 pointer-events-none">
      <div className="max-w-3xl mx-auto pointer-events-auto rounded-xl bg-neutral text-neutral-content px-3.5 sm:px-5 h-14 shadow-2xl border border-base-content/10 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onOpenBag}
          className="flex items-center gap-2.5 min-w-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-lg py-1"
        >
          <ShoppingBag className="w-4 h-4 text-bar-accent shrink-0" aria-hidden="true" />
          <div className="flex items-baseline gap-2 truncate">
            <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">
              {countLabel}
            </span>
            <span className="font-mono text-xs sm:text-sm font-bold text-bar-accent tabular-nums whitespace-nowrap">
              {subtotal.toFixed(2)} {t.currency}
            </span>
          </div>
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary btn-sm h-9 min-h-9 rounded-lg px-3.5 sm:px-4 gap-1.5 font-semibold whitespace-nowrap shrink-0"
        >
          <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline text-xs sm:text-sm">{t.sendWhatsapp}</span>
          <span className="sm:hidden text-xs">{t.sendWhatsappShort}</span>
        </a>
      </div>
    </div>
  );
}

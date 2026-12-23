import { Coffee, Croissant, Package, Plus, Utensils } from 'lucide-react';
import { CATEGORY_IDS, type Language, type MenuCategory, type MenuItem } from '../data/catalog.ts';
import type { CopyDictionary } from '../data/i18n.ts';
import { TiltCard } from './TiltCard.tsx';

interface MenuSectionProps {
  t: CopyDictionary;
  lang: Language;
  items: MenuItem[];
  activeCategory: MenuCategory;
  bagQtyById: Record<string, number>;
  onSelectCategory: (cat: MenuCategory) => void;
  onAddItem: (item: MenuItem) => void;
}

const CATEGORY_ICONS = {
  coffee: Coffee,
  bakery: Croissant,
  breakfast: Utensils,
  roastery: Package,
} as const;

export function MenuSection({
  t,
  lang,
  items,
  activeCategory,
  bagQtyById,
  onSelectCategory,
  onAddItem,
}: MenuSectionProps) {
  const filteredItems = items.filter((item) => item.cat === activeCategory);

  return (
    <section id="menu" className="py-12 md:py-16 border-t border-hairline scroll-mt-20">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold tracking-wide text-primary">
            {t.menuEyebrow}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-base-content text-balance">
            {t.menuTitle}
          </h2>
        </div>

        <div
          role="tablist"
          aria-label={t.navMenu}
          className="flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-base-200 border border-hairline w-fit max-w-full"
        >
          {CATEGORY_IDS.map((cat) => {
            const Icon = CATEGORY_ICONS[cat];
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onSelectCategory(cat)}
                className={`inline-flex items-center gap-2 rounded-lg px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  isActive
                    ? 'bg-primary text-primary-content shadow-sm'
                    : 'text-ink-muted hover:text-base-content hover:bg-surface-soft'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">{t.tabs[cat]}</span>
                <span className="sm:hidden">{t.tabsShort[cat]}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5 items-stretch stage-3d">
        {filteredItems.map((item) => {
          const inBagQty = bagQtyById[item.id] ?? 0;
          return (
            <TiltCard
              key={item.id}
              maxDeg={9}
              liftPx={6}
              className="rounded-2xl bg-surface-card border border-hairline p-5 flex items-center justify-between gap-4 h-full"
            >
              <div className="tilt-layer-sm flex flex-col gap-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-secondary">
                    {lang === 'ar' ? item.tagAr : item.tagEn}
                  </span>
                  <span aria-hidden="true" className="text-ink-muted">
                    ·
                  </span>
                  <span className="font-mono font-bold text-primary tabular-nums">
                    {item.price.toFixed(2)} {t.currency}
                  </span>
                  {inBagQty > 0 && (
                    <>
                      <span aria-hidden="true" className="text-ink-muted">
                        ·
                      </span>
                      <span className="font-mono font-bold text-base-content tabular-nums">
                        {inBagQty}×
                      </span>
                    </>
                  )}
                </div>

                <h3 className="font-body text-base md:text-lg font-bold text-base-content leading-snug">
                  {lang === 'ar' ? item.nameAr : item.nameEn}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {lang === 'ar' ? item.descAr : item.descEn}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onAddItem(item)}
                className="tilt-layer-md btn btn-primary btn-sm h-10 min-h-10 rounded-lg px-3.5 sm:px-4 gap-1.5 font-semibold whitespace-nowrap shrink-0 shadow-md"
              >
                <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">{t.addBtn}</span>
                <span className="sm:hidden">{t.addBtnShort}</span>
              </button>
            </TiltCard>
          );
        })}
      </div>
    </section>
  );
}

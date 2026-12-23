import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, MessageCircle, PlusCircle, ShoppingBag, Star } from 'lucide-react';
import {
  INITIAL_BAG,
  MENU_ITEMS,
  STORE_META,
  type BagEntry,
  type Language,
  type MenuCategory,
  type MenuItem,
  type StoreMeta,
  type ThemeMode,
} from './data/catalog.ts';
import { I18N } from './data/i18n.ts';
import { fetchStoreCatalog, requestOrderPreview } from './lib/api.ts';
import { buildOrderPreview, type OrderPreview } from './lib/order.ts';
import { BagDrawer } from './components/BagDrawer.tsx';
import { Header } from './components/Header.tsx';
import { MenuSection } from './components/MenuSection.tsx';
import { ResilientImage } from './components/ResilientImage.tsx';
import { StickyOrderBar } from './components/StickyOrderBar.tsx';
import { TiltCard } from './components/TiltCard.tsx';

const STORAGE_KEYS = {
  bag: 'ajda_bag_v1',
  lang: 'ajda_lang',
  theme: 'ajda_theme',
  note: 'ajda_delivery_note',
} as const;

function readInitialBag(): BagEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.bag);
    if (!raw) return INITIAL_BAG;
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return INITIAL_BAG;
    const valid = parsed.filter(
      (entry): entry is BagEntry =>
        Boolean(entry) &&
        typeof (entry as BagEntry).id === 'string' &&
        Number.isFinite((entry as BagEntry).qty) &&
        (entry as BagEntry).qty > 0,
    );
    return valid;
  } catch {
    return INITIAL_BAG;
  }
}

function readInitialLang(): Language {
  try {
    return localStorage.getItem(STORAGE_KEYS.lang) === 'ar' ? 'ar' : 'en';
  } catch {
    return 'en';
  }
}

function readInitialTheme(): ThemeMode {
  try {
    return localStorage.getItem(STORAGE_KEYS.theme) === 'ajda-dark'
      ? 'ajda-dark'
      : 'ajda-light';
  } catch {
    return 'ajda-light';
  }
}

function readInitialNote(): string {
  try {
    return localStorage.getItem(STORAGE_KEYS.note) ?? '';
  } catch {
    return '';
  }
}

export default function App() {
  const [store, setStore] = useState<StoreMeta>(STORE_META);
  const [catalog, setCatalog] = useState<MenuItem[]>(MENU_ITEMS);
  const [lang, setLang] = useState<Language>(readInitialLang);
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('coffee');
  const [bag, setBag] = useState<BagEntry[]>(readInitialBag);
  const [note, setNote] = useState<string>(readInitialNote);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [serverPreview, setServerPreview] = useState<OrderPreview | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const t = I18N[lang];

  // Sync HTML lang, dir, and DaisyUI theme + Tailwind dark class
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(STORAGE_KEYS.lang, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'ajda-dark');
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bag, JSON.stringify(bag));
    } catch {
      // Ignore storage errors
    }
  }, [bag]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.note, note);
    } catch {
      // Ignore storage errors
    }
  }, [note]);

  // Hydrate catalog from HonoJS API when available; silently fall back to static bundle on GitHub Pages
  useEffect(() => {
    let cancelled = false;
    void fetchStoreCatalog().then((res) => {
      if (cancelled) return;
      setStore(res.store);
      setCatalog(res.items);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Instant local calculation + background sync with Hono POST /api/orders/preview
  const localPreview = useMemo(
    () => buildOrderPreview(bag, lang, note, catalog),
    [bag, lang, note, catalog],
  );

  useEffect(() => {
    let cancelled = false;
    const timer = window.setTimeout(() => {
      void requestOrderPreview(bag, lang, note, catalog).then((preview) => {
        if (!cancelled) setServerPreview(preview);
      });
    }, 180);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [bag, lang, note, catalog]);

  // Use instant localPreview whenever bag/lang/note changes so prices never lag
  const activePreview =
    serverPreview &&
    serverPreview.totalQty === localPreview.totalQty &&
    serverPreview.subtotal === localPreview.subtotal &&
    serverPreview.whatsappUrl === localPreview.whatsappUrl
      ? serverPreview
      : localPreview;

  const bagQtyById = useMemo(() => {
    const map: Record<string, number> = {};
    for (const entry of bag) {
      map[entry.id] = entry.qty;
    }
    return map;
  }, [bag]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const addItemById = useCallback(
    (id: string, customToast?: string) => {
      setBag((prev) => {
        const existing = prev.find((entry) => entry.id === id);
        if (existing) {
          return prev.map((entry) =>
            entry.id === id ? { ...entry, qty: Math.min(99, entry.qty + 1) } : entry,
          );
        }
        return [...prev, { id, qty: 1 }];
      });
      const item = catalog.find((entry) => entry.id === id);
      const label = item ? (lang === 'ar' ? item.nameAr : item.nameEn) : '';
      showToast(customToast || (label ? `${t.addedToast} · ${label}` : t.addedToast));
    },
    [catalog, lang, showToast, t.addedToast],
  );

  const handleAddItem = useCallback(
    (item: MenuItem) => {
      addItemById(item.id);
    },
    [addItemById],
  );

  const handleAddCombo = useCallback(() => {
    setBag((prev) => {
      const next = [...prev];
      for (const comboId of store.comboIds) {
        const idx = next.findIndex((entry) => entry.id === comboId);
        if (idx >= 0) {
          next[idx] = { ...next[idx], qty: Math.min(99, next[idx].qty + 1) };
        } else {
          next.push({ id: comboId, qty: 1 });
        }
      }
      return next;
    });
    showToast(t.comboAddedToast);
  }, [showToast, store.comboIds, t.comboAddedToast]);

  const handleChangeQty = useCallback((id: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((entry) => (entry.id === id ? { ...entry, qty: entry.qty + delta } : entry))
        .filter((entry) => entry.qty > 0),
    );
  }, []);

  const handleRemoveItem = useCallback((id: string) => {
    setBag((prev) => prev.filter((entry) => entry.id !== id));
  }, []);

  const handleClearBag = useCallback(() => {
    setBag([]);
    setNote('');
    showToast(t.clearedToast);
  }, [showToast, t.clearedToast]);

  const comboTotal = useMemo(() => {
    return store.comboIds
      .reduce((sum, id) => {
        const found = catalog.find((item) => item.id === id);
        return sum + (found ? found.price : 0);
      }, 0)
      .toFixed(2);
  }, [catalog, store.comboIds]);

  return (
    <div id="top" className="min-h-screen bg-base-100 text-base-content transition-colors duration-200">
      <Header
        t={t}
        lang={lang}
        theme={theme}
        totalQty={activePreview.totalQty}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
        onToggleTheme={() =>
          setTheme((prev) => (prev === 'ajda-light' ? 'ajda-dark' : 'ajda-light'))
        }
        onOpenBag={() => setIsDrawerOpen(true)}
      />

      <main className="max-w-6xl mx-auto px-4 md:px-6 pb-28">
        {/* Panoramic Editorial Hero + Dual 3D Stage */}
        <section className="py-10 md:py-14 flex flex-col gap-8 md:gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
            <div className="lg:col-span-7 flex flex-col gap-4 items-start">
              <p className="text-xs sm:text-sm font-semibold text-primary tracking-wide">
                {t.heroEyebrow}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.08] tracking-tight text-base-content text-balance">
                {t.heroTitle}
              </h1>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-5 items-start">
              <p className="text-base text-ink-muted leading-relaxed text-pretty max-w-prose">
                {t.heroSubtitle}
              </p>
              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                <a
                  href={store.talabatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary h-12 min-h-12 rounded-xl px-6 gap-2 font-semibold shadow-md flex-1 sm:flex-initial whitespace-nowrap"
                >
                  <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.ctaTalabat}</span>
                </a>

                <a
                  href="#menu"
                  className="btn h-12 min-h-12 rounded-xl bg-surface-card border border-hairline text-base-content hover:bg-surface-soft px-5 gap-2 font-semibold flex-1 sm:flex-initial whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                  <span>{t.ctaBuildOrder}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Dual 3D Spatial Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 stage-3d items-stretch">
            {/* Main 3D Signature Card */}
            <TiltCard
              maxDeg={12}
              liftPx={10}
              restRotateX={3}
              restRotateY={4.5}
              className="lg:col-span-8 relative rounded-2xl bg-surface-card border border-hairline p-3 sm:p-4 flex flex-col justify-between gap-3"
            >
              <div className="tilt-layer-sm relative rounded-xl overflow-hidden bg-surface-soft h-64 sm:h-80 lg:h-[26rem]">
                <ResilientImage
                  src={store.images.heroSignature}
                  alt="AJDA takeaway coffee cup and warm Chocolate Melting Cake"
                  fallbackLabel={t.heroCardTitle}
                  loading="eager"
                  className="w-full h-full object-cover"
                />

                {/* Top Rating Overlay */}
                <div className="float-z-sm absolute top-3 end-3 rounded-lg bg-surface-card/95 backdrop-blur-sm border border-hairline px-3 py-1.5 shadow-md flex items-center gap-1.5">
                  <Star
                    className="w-4 h-4 text-secondary fill-secondary shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs sm:text-sm font-bold text-base-content tabular-nums">
                    {store.rating} · {store.reviewCount}
                  </span>
                </div>
              </div>

              {/* Bottom Signature Combo Bar */}
              <div className="float-z-lg rounded-xl bg-surface-soft border border-hairline p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="text-xs font-semibold text-secondary">
                    {t.heroCardTag}
                  </span>
                  <span className="text-sm sm:text-base font-bold text-base-content truncate">
                    <span className="hidden sm:inline">{t.heroCardTitle}</span>
                    <span className="sm:hidden">{t.heroCardTitleShort}</span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleAddCombo}
                  className="btn btn-primary btn-sm h-10 min-h-10 rounded-lg px-4 gap-2 font-mono font-bold tabular-nums whitespace-nowrap shrink-0 shadow-md"
                >
                  <span>
                    {comboTotal} {t.currency}
                  </span>
                  <PlusCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </TiltCard>

            {/* Secondary 3D Proof & Storefront Card */}
            <TiltCard
              maxDeg={13}
              liftPx={10}
              restRotateX={3}
              restRotateY={-5.5}
              className="lg:col-span-4 rounded-2xl bg-surface-card border border-hairline p-3 sm:p-4 flex flex-col justify-between gap-4"
            >
              <div className="tilt-layer-md rounded-xl overflow-hidden h-52 lg:h-56 bg-surface-soft shadow-sm">
                <ResilientImage
                  src={store.images.storefrontNight}
                  alt="AJDA Coffee & Bakery glowing storefront at night on Petra Street"
                  fallbackLabel={t.brandName}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="tilt-layer-sm flex flex-col gap-1.5 px-1">
                <span className="text-xs font-semibold text-primary">
                  {t.heroSideTag}
                </span>
                <h2 className="font-display text-xl lg:text-2xl font-bold text-base-content leading-tight">
                  {t.heroSideTitle}
                </h2>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {t.heroSideBody}
                </p>
              </div>

              <div className="tilt-layer-sm grid grid-cols-2 gap-4 px-1 pt-3.5 border-t border-hairline">
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-base font-bold text-primary tabular-nums">
                    24/7
                  </span>
                  <span className="text-xs font-medium text-ink-muted">
                    {t.statHours}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-base font-bold text-secondary tabular-nums">
                    {store.avgDeliveryMin} min
                  </span>
                  <span className="text-xs font-medium text-ink-muted">
                    {t.statDelivery}
                  </span>
                </div>
              </div>
            </TiltCard>
          </div>
        </section>

        {/* 2-Column Split Story & Staggered 3D Gallery */}
        <section
          id="story"
          className="py-12 md:py-16 border-t border-hairline grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start scroll-mt-20"
        >
          <div className="lg:col-span-5 flex flex-col gap-4 stage-3d">
            <span className="text-xs font-semibold tracking-wide text-secondary">
              {t.storyEyebrow}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-base-content text-balance">
              {t.storyTitle}
            </h2>
            <p className="text-base text-ink-muted leading-relaxed max-w-prose">
              {t.storyCopy}
            </p>
            <TiltCard
              maxDeg={12}
              liftPx={8}
              restRotateX={2}
              restRotateY={3}
              className="mt-2 rounded-xl bg-surface-soft border border-hairline p-5 flex flex-col gap-1.5"
            >
              <h3 className="tilt-layer-sm text-base font-bold text-base-content">
                {t.storyCard1Title}
              </h3>
              <p className="tilt-layer-sm text-sm text-ink-muted leading-relaxed">
                {t.storyCard1Body}
              </p>
            </TiltCard>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-5 stage-3d items-stretch">
            <TiltCard
              maxDeg={12}
              liftPx={9}
              restRotateX={2.5}
              restRotateY={4}
              className="rounded-2xl bg-surface-card border border-hairline p-4 flex flex-col gap-4 h-full"
            >
              <div className="tilt-layer-md rounded-xl overflow-hidden h-56 bg-surface-soft shadow-sm">
                <ResilientImage
                  src={store.images.craftedTray}
                  alt="AJDA iced lattes and chocolate melting cake on tray"
                  fallbackLabel={t.storyCard2Title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="tilt-layer-sm flex flex-col gap-1.5 px-1">
                <h3 className="text-lg font-bold text-base-content">
                  {t.storyCard2Title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {t.storyCard2Body}
                </p>
              </div>
            </TiltCard>

            <TiltCard
              maxDeg={12}
              liftPx={9}
              restRotateX={2.5}
              restRotateY={-4}
              className="rounded-2xl bg-surface-card border border-hairline p-4 flex flex-col gap-4 h-full"
            >
              <div className="tilt-layer-md rounded-xl overflow-hidden h-56 bg-surface-soft shadow-sm">
                <ResilientImage
                  src={store.images.berryToast}
                  alt="AJDA fresh berry French toast brioche"
                  fallbackLabel={t.storyCard3Title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="tilt-layer-sm flex flex-col gap-1.5 px-1">
                <h3 className="text-lg font-bold text-base-content">
                  {t.storyCard3Title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {t.storyCard3Body}
                </p>
              </div>
            </TiltCard>
          </div>
        </section>

        {/* Interactive Menu & Quick-Order Builder */}
        <MenuSection
          t={t}
          lang={lang}
          items={catalog}
          activeCategory={activeCategory}
          bagQtyById={bagQtyById}
          onSelectCategory={setActiveCategory}
          onAddItem={handleAddItem}
        />

        {/* Cobalt Primary Roastery Spotlight */}
        <section id="roastery" className="py-12 md:py-16 border-t border-hairline scroll-mt-20">
          <div className="rounded-2xl bg-roastery-bg text-roastery-ink p-6 sm:p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center stage-3d shadow-xl">
            <div className="lg:col-span-6 flex flex-col gap-4 items-start">
              <span className="text-xs font-semibold tracking-wide text-roastery-ink/85">
                {t.roasteryEyebrow}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-balance">
                {t.roasteryTitle}
              </h2>
              <p className="text-sm sm:text-base text-roastery-ink/90 leading-relaxed max-w-prose">
                {t.roasteryBody}
              </p>
              <button
                type="button"
                onClick={() => addItemById('roast-house')}
                className="btn mt-2 h-11 min-h-11 rounded-xl bg-white text-[#00268F] border-0 hover:bg-[#E1E1F2] px-5 font-semibold shadow-md whitespace-nowrap"
              >
                {t.roasteryBtn}
              </button>
            </div>

            <div className="lg:col-span-6">
              <TiltCard
                maxDeg={11}
                liftPx={8}
                className="rounded-xl overflow-hidden bg-white/10 border border-white/20"
              >
                <ResilientImage
                  src={store.images.roasteryBeans}
                  alt="AJDA Roastery whole bean bags and V60 dripper"
                  fallbackLabel={t.roasteryEyebrow}
                  className="w-full h-64 sm:h-72 object-cover"
                />
              </TiltCard>
            </div>
          </div>
        </section>

        {/* Visit & Delivery Footer */}
        <footer id="visit" className="pt-12 pb-6 border-t border-hairline scroll-mt-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            <div className="flex flex-col gap-1.5">
              <h3 className="font-display text-lg font-bold text-base-content">
                {t.footerBrand}
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed">{t.footerAddress}</p>
            </div>

            <div className="flex flex-col gap-1.5">
              <h3 className="text-base font-bold text-base-content">
                {t.footerHoursTitle}
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed tabular-nums">
                {t.footerHours}
              </p>
            </div>

            <div className="flex flex-col gap-2 items-start md:items-end">
              <a
                href={store.talabatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary h-11 min-h-11 rounded-xl px-5 font-semibold whitespace-nowrap"
              >
                {t.ctaTalabat}
              </a>
              <span className="text-xs text-ink-muted">{t.footerNote}</span>
            </div>
          </div>
        </footer>
      </main>

      <StickyOrderBar
        t={t}
        totalQty={activePreview.totalQty}
        subtotal={activePreview.subtotal}
        whatsappUrl={activePreview.whatsappUrl}
        onOpenBag={() => setIsDrawerOpen(true)}
      />

      <BagDrawer
        isOpen={isDrawerOpen}
        t={t}
        lang={lang}
        store={store}
        preview={activePreview}
        note={note}
        onChangeNote={setNote}
        onChangeQty={handleChangeQty}
        onRemoveItem={handleRemoveItem}
        onClearBag={handleClearBag}
        onClose={() => setIsDrawerOpen(false)}
      />

      {/* DaisyUI Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="toast toast-top toast-center z-50 mt-16 pointer-events-none"
        >
          <div className="alert bg-neutral text-neutral-content border border-base-content/10 shadow-xl py-2.5 px-4 rounded-xl flex items-center gap-2 text-sm font-medium">
            <Check className="w-4 h-4 text-bar-accent shrink-0" aria-hidden="true" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
    </div>
  );
}

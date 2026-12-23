import { Globe, Moon, ShoppingBag, Sun } from 'lucide-react';
import type { Language, ThemeMode } from '../data/catalog.ts';
import type { CopyDictionary } from '../data/i18n.ts';

interface HeaderProps {
  t: CopyDictionary;
  lang: Language;
  theme: ThemeMode;
  totalQty: number;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onOpenBag: () => void;
}

export function Header({
  t,
  lang,
  theme,
  totalQty,
  onToggleLang,
  onToggleTheme,
  onOpenBag,
}: HeaderProps) {
  const isDark = theme === 'ajda-dark';

  return (
    <header className="sticky top-0 z-40 bg-surface-card/95 backdrop-blur-md border-b border-hairline">
      <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-lg"
        >
          <span
            aria-hidden="true"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-primary text-primary-content font-display text-lg font-bold shrink-0"
          >
            A
          </span>
          <span className="font-display text-base md:text-lg font-bold tracking-tight text-base-content">
            {t.brandName}
          </span>
        </a>

        {/* Zone 2: 4 Clean Single-Line Nav Links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-6 lg:gap-8">
          <a
            href="#story"
            className="text-sm font-medium text-ink-muted hover:text-primary hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.navStory}
          </a>
          <a
            href="#menu"
            className="text-sm font-medium text-ink-muted hover:text-primary hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.navMenu}
          </a>
          <a
            href="#roastery"
            className="text-sm font-medium text-ink-muted hover:text-primary hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.navRoastery}
          </a>
          <a
            href="#visit"
            className="text-sm font-medium text-ink-muted hover:text-primary hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.navVisit}
          </a>
        </nav>

        {/* Zone 3: Language, Theme, and Bag Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={
              lang === 'en' ? 'Switch language to Arabic' : 'Switch language to English'
            }
            className="btn btn-sm h-10 min-h-10 rounded-lg bg-surface-soft border border-hairline text-base-content hover:bg-base-200 px-2.5 sm:px-3 gap-1.5 font-medium whitespace-nowrap shrink-0"
          >
            <Globe className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <span className="text-xs sm:text-sm">
              <span className="sm:hidden">{lang === 'en' ? 'AR' : 'EN'}</span>
              <span className="hidden sm:inline">{t.switchLangLabel}</span>
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? t.switchThemeLight : t.switchThemeDark}
            className="btn btn-sm btn-square h-10 w-10 min-h-10 rounded-lg bg-surface-soft border border-hairline text-base-content hover:bg-base-200 shrink-0"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-secondary" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 text-primary" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            aria-label={t.openBagLabel}
            className="btn btn-sm btn-primary h-10 min-h-10 rounded-lg px-3 sm:px-4 gap-2 font-semibold whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden lg:inline text-sm">{t.bagBtn}</span>
            <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-md bg-surface-card text-primary font-mono text-xs font-bold tabular-nums">
              {totalQty}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}

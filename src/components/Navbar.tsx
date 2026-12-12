import { useState } from 'react';
import { Globe, Menu, Moon, Sun, Wind, X } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import type { Language, PageId } from '../types/air';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  t: TranslationBundle;
}

const NAV_ITEMS: Array<{ id: PageId; key: keyof TranslationBundle['nav'] }> = [
  { id: 'home', key: 'home' },
  { id: 'compare', key: 'compare' },
  { id: 'map', key: 'map' },
  { id: 'quiz', key: 'quiz' },
  { id: 'reports', key: 'reports' },
  { id: 'tips', key: 'tips' },
];

export function Navbar({
  activePage,
  onNavigate,
  language,
  onChangeLanguage,
  theme,
  onToggleTheme,
  t,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelectPage = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm dark:border-[#1F302D] dark:bg-[#0E1715]/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleSelectPage('home');
          }}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-lg font-bold tracking-tight text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600 dark:text-slate-50"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-white dark:bg-teal-500 dark:text-slate-950">
            <Wind className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-display">{t.appName}</span>
        </a>

        {/* Zone 2: Clean Typography Nav Links */}
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectPage(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600 ${
                  isActive
                    ? 'text-teal-700 dark:text-teal-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {t.nav[item.key]}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-teal-600 dark:bg-teal-400"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Selector + Theme Toggle + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div className="relative flex items-center">
            <Globe
              className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-slate-500 dark:text-slate-400"
              aria-hidden="true"
            />
            <label htmlFor="language-select" className="sr-only">
              {t.nav.language}
            </label>
            <select
              id="language-select"
              value={language}
              onChange={(e) => onChangeLanguage(e.target.value as Language)}
              aria-label={t.nav.language}
              className="h-9 cursor-pointer appearance-none rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-7 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 focus-visible:outline-2 focus-visible:outline-teal-600 dark:border-[#243835] dark:bg-[#142220] dark:text-slate-200 dark:hover:border-teal-700"
            >
              <option value="en">English</option>
              <option value="hi">हिन्दी</option>
              <option value="mr">मराठी</option>
            </select>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2.5 text-[10px] text-slate-500 dark:text-slate-400"
            >
              ▾
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? t.nav.lightMode : t.nav.darkMode}
            title={theme === 'dark' ? t.nav.lightMode : t.nav.darkMode}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-teal-600 dark:border-[#243835] dark:bg-[#142220] dark:text-slate-200 dark:hover:bg-[#1B2E2B]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-300" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-slate-700" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={t.nav.menu}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-teal-600 dark:border-[#243835] dark:bg-[#142220] dark:text-slate-200 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-4 py-3 dark:border-[#1F302D] dark:bg-[#0E1715] lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectPage(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-11 items-center justify-center rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-teal-600 text-white dark:bg-teal-500 dark:text-slate-950'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100 dark:bg-[#142220] dark:text-slate-200 dark:hover:bg-[#1C2F2C]'
                  }`}
                >
                  {t.nav[item.key]}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}

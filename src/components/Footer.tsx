import type { TranslationBundle } from '../i18n/translations';
import type { PageId } from '../types/air';

interface FooterProps {
  t: TranslationBundle;
  onNavigate: (page: PageId) => void;
}

export function Footer({ t, onNavigate }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white dark:border-[#1F302D] dark:bg-[#0E1715]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="max-w-xl space-y-1.5">
          <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
            {t.appName}
          </p>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {t.footer.disclaimer}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-400">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-teal-700 dark:hover:text-teal-300"
          >
            {t.nav.home}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('compare')}
            className="hover:text-teal-700 dark:hover:text-teal-300"
          >
            {t.nav.compare}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('map')}
            className="hover:text-teal-700 dark:hover:text-teal-300"
          >
            {t.nav.map}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('quiz')}
            className="hover:text-teal-700 dark:hover:text-teal-300"
          >
            {t.nav.quiz}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('reports')}
            className="hover:text-teal-700 dark:hover:text-teal-300"
          >
            {t.nav.reports}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('tips')}
            className="hover:text-teal-700 dark:hover:text-teal-300"
          >
            {t.nav.tips}
          </button>
        </div>
      </div>

      <div className="border-t border-slate-100 px-4 py-4 text-center text-xs text-slate-500 dark:border-[#192825] dark:text-slate-500">
        {t.footer.copyright}
      </div>
    </footer>
  );
}

import { Factory, Leaf } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';

interface TipsViewProps {
  t: TranslationBundle;
}

export function TipsView({ t }: TipsViewProps) {
  return (
    <div className="space-y-10">
      <header className="space-y-2">
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          {t.tips.title}
        </h1>
        <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          {t.tips.subtitle}
        </p>
      </header>

      {/* Major Pollution Sources */}
      <section aria-labelledby="sources-heading" className="space-y-4">
        <div className="flex items-center gap-2.5">
          <Factory className="h-5 w-5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
          <div>
            <h2
              id="sources-heading"
              className="font-display text-xl font-bold text-slate-900 dark:text-white"
            >
              {t.tips.sourcesTitle}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.tips.sourcesSubtitle}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {t.tips.sources.map((src, idx) => (
            <article
              key={idx}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-[#1F302D] dark:bg-[#121E1C]"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                    {src.title}
                  </h3>
                  <span className="font-mono text-sm font-bold text-teal-700 tabular-nums dark:text-teal-300">
                    {src.share}
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {src.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Actionable Tips to Reduce Pollution */}
      <section aria-labelledby="actions-heading" className="space-y-4">
        <div className="flex items-center gap-2.5">
          <Leaf className="h-5 w-5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
          <div>
            <h2
              id="actions-heading"
              className="font-display text-xl font-bold text-slate-900 dark:text-white"
            >
              {t.tips.actionsTitle}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.tips.actionsSubtitle}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {t.tips.actions.map((tip, idx) => (
            <article
              key={idx}
              className="rounded-xl border border-slate-200 bg-white p-5 dark:border-[#1F302D] dark:bg-[#121E1C]"
            >
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-mono font-semibold text-teal-700 tabular-nums dark:text-teal-300">
                  0{idx + 1}
                </span>
                <span aria-hidden="true">·</span>
                <span>{tip.impact}</span>
              </div>
              <h3 className="mt-1.5 font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                {tip.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {tip.detail}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

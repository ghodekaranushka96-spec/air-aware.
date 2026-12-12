import { useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import { calculateQuizScore } from '../utils/aqi';

interface QuizViewProps {
  t: TranslationBundle;
}

export function QuizView({ t }: QuizViewProps) {
  const questions = t.quiz.questions;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Array<number | null>>(() =>
    Array(questions.length).fill(null)
  );
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = questions[currentIndex];
  const selectedOption = answers[currentIndex];
  const hasAnsweredCurrent = selectedOption !== null;

  const handleSelectOption = (optionIdx: number) => {
    if (hasAnsweredCurrent) return;
    setAnswers((prev) => {
      const next = [...prev];
      next[currentIndex] = optionIdx;
      return next;
    });
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handleRetake = () => {
    setAnswers(Array(questions.length).fill(null));
    setCurrentIndex(0);
    setIsFinished(false);
  };

  const score = calculateQuizScore(
    answers,
    questions.map((q) => q.correctIndex)
  );

  if (isFinished) {
    const tierMessage =
      score.percentage >= 80
        ? t.quiz.tierExcellent
        : score.percentage >= 50
          ? t.quiz.tierGood
          : t.quiz.tierKeepLearning;

    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-[#1F302D] dark:bg-[#121E1C]">
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            {t.quiz.scoreTitle}
          </h1>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="font-mono text-5xl font-bold text-teal-600 tabular-nums dark:text-teal-400">
              {score.correct}/{score.total}
            </span>
            <span className="font-mono text-lg font-semibold text-slate-500 tabular-nums dark:text-slate-400">
              ({score.percentage}%)
            </span>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {t.quiz.scoreSummary} <strong className="font-mono">{score.correct}</strong> / {score.total}.{' '}
            {tierMessage}
          </p>

          <button
            type="button"
            onClick={handleRetake}
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-teal-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{t.quiz.retake}</span>
          </button>
        </section>
      </div>
    );
  }

  const progressPct = Math.round(((currentIndex + 1) / questions.length) * 100);
  const isCorrect = selectedOption === currentQuestion.correctIndex;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-2">
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          {t.quiz.title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">{t.quiz.subtitle}</p>
      </header>

      <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-[#1F302D] dark:bg-[#121E1C]">
        {/* Progress Header */}
        <div className="mb-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span className="font-mono tabular-nums">
              {t.quiz.questionProgress} {currentIndex + 1} / {questions.length}
            </span>
            <span className="font-mono tabular-nums">{progressPct}%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-[#0B1312]">
            <div
              className="h-full rounded-full bg-teal-600 transition-all duration-300 dark:bg-teal-400"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <h2 className="font-display text-lg font-semibold leading-snug text-slate-900 sm:text-xl dark:text-white">
          {currentQuestion.question}
        </h2>

        {/* Options */}
        <div className="mt-5 space-y-3">
          {currentQuestion.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isRightOption = idx === currentQuestion.correctIndex;

            let optionClasses =
              'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-teal-500 hover:bg-teal-50/50 dark:border-[#243835] dark:bg-[#0B1312] dark:text-slate-200 dark:hover:border-teal-500/60';

            if (hasAnsweredCurrent) {
              if (isRightOption) {
                optionClasses =
                  'border-green-500 bg-green-50 text-green-900 dark:border-green-600 dark:bg-green-950/40 dark:text-green-100';
              } else if (isSelected && !isRightOption) {
                optionClasses =
                  'border-red-500 bg-red-50 text-red-900 dark:border-red-600 dark:bg-red-950/40 dark:text-red-100';
              } else {
                optionClasses =
                  'border-slate-200 bg-slate-50/40 text-slate-400 dark:border-[#1F302D] dark:bg-[#0B1312] dark:text-slate-500';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={hasAnsweredCurrent}
                onClick={() => handleSelectOption(idx)}
                className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-colors ${optionClasses}`}
              >
                <span>{opt}</span>
                {hasAnsweredCurrent && isRightOption && (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-green-600 dark:text-green-400" aria-hidden="true" />
                )}
                {hasAnsweredCurrent && isSelected && !isRightOption && (
                  <XCircle className="h-4 w-4 shrink-0 text-red-600 dark:text-red-400" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {/* Instant Feedback & Explanation */}
        {hasAnsweredCurrent && (
          <div className="mt-6 space-y-4 border-t border-slate-100 pt-5 dark:border-[#1F302D]">
            <div
              role="status"
              className={`rounded-lg border p-4 text-sm ${
                isCorrect
                  ? 'border-green-200 bg-green-50 text-green-900 dark:border-green-800 dark:bg-green-950/30 dark:text-green-100'
                  : 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-100'
              }`}
            >
              <p className="font-semibold">
                {isCorrect ? t.quiz.correctFeedback : t.quiz.incorrectFeedback}
              </p>
              <p className="mt-1 text-xs leading-relaxed opacity-90">
                {currentQuestion.explanation}
              </p>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="h-10 rounded-xl bg-teal-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
              >
                {currentIndex + 1 < questions.length
                  ? t.quiz.nextQuestion
                  : t.quiz.finishQuiz}
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

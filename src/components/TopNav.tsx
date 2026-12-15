import { Captions, CheckCircle2, ChevronRight } from 'lucide-react';
import { getCopy } from '../i18n/translations';
import type { Language, WorkflowStep } from '../types/subtitle';

interface TopNavProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  step: WorkflowStep;
  hasFiles: boolean;
  onNavigateStep: (target: WorkflowStep) => void;
  onResetHome: () => void;
}

export function TopNav({
  lang,
  onChangeLang,
  step,
  hasFiles,
  onNavigateStep,
  onResetHome,
}: TopNavProps) {
  const t = getCopy(lang);

  const stepOrder: WorkflowStep[] = ['upload', 'review', 'done'];
  const currentIdx = stepOrder.indexOf(step);

  const canJumpTo = (target: WorkflowStep) => {
    if (target === 'upload') return true;
    if (target === 'review') return hasFiles && currentIdx >= 1;
    if (target === 'done') return hasFiles && currentIdx >= 2;
    return false;
  };

  return (
    <header className="relative z-30 w-full h-16 shrink-0 bg-surface-container-low border-b border-outline-variant">
      <div className="flex justify-between items-center gap-6 w-full max-w-7xl mx-auto px-6 h-16">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={onResetHome}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg p-1 -ml-1 transition-colors hover:opacity-90 cursor-pointer"
        >
          <span className="w-8 h-8 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
            <Captions className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="font-display text-[18px] leading-[26px] font-bold text-text-primary tracking-tight whitespace-nowrap shrink-0">
            SubBatch
          </span>
        </button>

        {/* Zone 2: Center Step Indicator (Desktop) */}
        <nav aria-label="Workflow steps" className="hidden md:flex items-center gap-2">
          {/* Step 1 */}
          {currentIdx > 0 ? (
            <button
              type="button"
              onClick={() => onNavigateStep('upload')}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-tertiary text-[12px] font-medium hover:bg-surface-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.step1}</span>
            </button>
          ) : (
            <span
              aria-current="step"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary-container/20 border border-primary/20 text-primary text-[14px] font-medium whitespace-nowrap shrink-0"
            >
              <span className="w-2 h-2 rounded-full bg-primary shrink-0" aria-hidden="true" />
              <span>{t.step1}</span>
            </span>
          )}

          <ChevronRight className="w-4 h-4 text-outline shrink-0" aria-hidden="true" />

          {/* Step 2 */}
          {currentIdx > 1 ? (
            <button
              type="button"
              onClick={() => onNavigateStep('review')}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-tertiary text-[12px] font-medium hover:bg-surface-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.step2}</span>
            </button>
          ) : currentIdx === 1 ? (
            <span
              aria-current="step"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary-container/20 border border-primary/20 text-primary text-[14px] font-medium whitespace-nowrap shrink-0"
            >
              <span className="w-2 h-2 rounded-full bg-primary shrink-0" aria-hidden="true" />
              <span>{t.step2}</span>
            </span>
          ) : (
            <button
              type="button"
              disabled={!canJumpTo('review')}
              onClick={() => canJumpTo('review') && onNavigateStep('review')}
              className="px-2.5 py-1.5 rounded-lg text-on-surface-variant text-[12px] font-medium whitespace-nowrap shrink-0 disabled:opacity-75 disabled:cursor-default enabled:hover:bg-surface-container-high enabled:hover:text-text-primary enabled:cursor-pointer transition-colors"
            >
              {t.step2}
            </button>
          )}

          <ChevronRight className="w-4 h-4 text-outline shrink-0" aria-hidden="true" />

          {/* Step 3 */}
          {currentIdx === 2 ? (
            <span
              aria-current="step"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary-container/20 border border-primary/20 text-primary text-[14px] font-medium whitespace-nowrap shrink-0"
            >
              <span className="w-2 h-2 rounded-full bg-primary shrink-0" aria-hidden="true" />
              <span>{t.step3}</span>
            </span>
          ) : (
            <span className="px-2.5 py-1.5 rounded-lg text-on-surface-variant text-[12px] font-medium whitespace-nowrap shrink-0">
              {t.step3}
            </span>
          )}
        </nav>

        {/* Mobile Active Step Indicator */}
        <div className="flex md:hidden items-center gap-2 text-primary text-[14px] font-medium whitespace-nowrap shrink-0">
          <span className="w-2 h-2 rounded-full bg-primary shrink-0" aria-hidden="true" />
          <span>{step === 'upload' ? t.step1 : step === 'review' ? t.step2 : t.step3}</span>
        </div>

        {/* Zone 3: Language Toggle */}
        <div className="flex items-center shrink-0">
          <div
            aria-label="Language selection"
            role="group"
            className="inline-flex items-center rounded-lg border border-outline-variant bg-surface-container-lowest p-0.5"
          >
            <button
              type="button"
              onClick={() => onChangeLang('bm')}
              className={`px-2.5 py-1 rounded-md text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'bm'
                  ? 'bg-surface-container-high text-text-primary shadow-sm'
                  : 'text-text-muted hover:text-text-primary'
              }`}
            >
              BM
            </button>
            <span className="text-outline-variant text-[11px] px-0.5 select-none" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`px-2.5 py-1 rounded-md text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-surface-container-high text-text-primary shadow-sm'
                  : 'text-text-muted hover:text-text-primary'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

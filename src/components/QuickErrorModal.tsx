import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { getCopy } from '../i18n/translations';
import type { Language, SubtitleFileItem } from '../types/subtitle';
import { parseTimecodeToMs } from '../utils/subtitleEngine';

interface QuickErrorModalProps {
  lang: Language;
  file: SubtitleFileItem;
  onClose: () => void;
  onSaveCue: (fileId: string, cueIndex: number, newStart: string, newEnd: string) => void;
}

export function QuickErrorModal({
  lang,
  file,
  onClose,
  onSaveCue,
}: QuickErrorModalProps) {
  const t = getCopy(lang);
  const issue = file.issues[0];

  const [startValue, setStartValue] = useState(issue ? issue.startRaw : '');
  const [endValue, setEndValue] = useState(issue ? issue.endRaw : '');
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (issue) {
      setStartValue(issue.startRaw);
      setEndValue(issue.endRaw);
      setValidationError(null);
    }
  }, [issue?.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!issue) return null;

  const prevEndMs = issue.prevEndRaw ? parseTimecodeToMs(issue.prevEndRaw) : null;
  const currentStartMs = parseTimecodeToMs(startValue);
  const currentEndMs = parseTimecodeToMs(endValue);

  const isStartValid = currentStartMs !== null;
  const isEndValid = currentEndMs !== null;
  const hasOverlap =
    isStartValid && prevEndMs !== null && currentStartMs < prevEndMs;
  const hasInvalidRange =
    isStartValid && isEndValid && currentEndMs <= currentStartMs;

  const isResolved = isStartValid && isEndValid && !hasOverlap && !hasInvalidRange;

  const handleApplySuggestion = () => {
    setStartValue(issue.suggestedStartRaw);
    setEndValue(issue.suggestedEndRaw);
    setValidationError(null);
  };

  const handleSave = () => {
    if (!isResolved) {
      setValidationError(t.invalidInputError);
      return;
    }
    onSaveCue(file.id, issue.cueIndex, startValue, endValue);
  };

  const issueBadgeText =
    issue.type === 'overlap'
      ? t.overlappingBadge
      : issue.type === 'invalid-range'
      ? t.invalidRangeBadge
      : t.malformedBadge;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-surface-container border border-outline-variant rounded-xl shadow-2xl overflow-hidden"
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-outline-variant flex items-center justify-between gap-4 bg-surface-container">
          <div className="flex items-center gap-2.5 min-w-0">
            <AlertCircle className="w-[22px] h-[22px] text-error shrink-0" aria-hidden="true" />
            <h2
              id="modal-title"
              className="font-display text-[18px] leading-[26px] font-semibold text-text-primary truncate tabular-nums"
            >
              {t.modalFixTitle(file.originalName, file.issues.length)}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.cancelBtn}
            className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-text-primary transition-colors active:scale-95 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body: Subtitle Lines */}
        <div className="p-6 space-y-4 bg-surface-container">
          {/* Previous Context Line */}
          {issue.prevLineNumber !== null && (
            <div className="p-4 rounded-lg bg-surface-container-low border border-outline-variant/80">
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="text-[11px] font-semibold text-text-muted uppercase tracking-wider tabular-nums">
                  {t.lineLabel(issue.prevLineNumber)}
                </span>
                <span className="font-mono text-[12px] font-medium text-on-surface-variant tabular-nums">
                  {issue.prevStartRaw} {'-->'} {issue.prevEndRaw}
                </span>
              </div>
              <p className="text-[16px] leading-[26px] text-on-surface">
                {issue.prevText}
              </p>
            </div>
          )}

          {/* Offending Line with Editable Timecode Inputs */}
          <div
            className={`p-4 rounded-lg border space-y-3 transition-colors ${
              isResolved
                ? 'bg-tertiary/10 border-tertiary/40'
                : 'bg-error-container/25 border-error/40'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span
                  className={`text-[11px] font-semibold uppercase tracking-wider tabular-nums ${
                    isResolved ? 'text-tertiary' : 'text-error'
                  }`}
                >
                  {t.lineLabel(issue.lineNumber)}
                </span>
                {!isResolved && (
                  <span className="px-2 py-0.5 rounded bg-error-container/70 text-on-error-container text-[11px] font-semibold">
                    {issueBadgeText}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  aria-label={`${t.lineLabel(issue.lineNumber)} start time`}
                  value={startValue}
                  onChange={(e) => {
                    setStartValue(e.target.value);
                    setValidationError(null);
                  }}
                  className={`w-32 px-2.5 py-1.5 rounded-lg bg-surface-container-lowest border font-mono text-[13px] text-text-primary tabular-nums focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-primary-container ${
                    isResolved
                      ? 'border-tertiary'
                      : !isStartValid || hasOverlap
                      ? 'border-error/60'
                      : 'border-outline-variant'
                  }`}
                />
                <span className="font-mono text-[12px] text-on-surface-variant">{'-->'}</span>
                <input
                  type="text"
                  aria-label={`${t.lineLabel(issue.lineNumber)} end time`}
                  value={endValue}
                  onChange={(e) => {
                    setEndValue(e.target.value);
                    setValidationError(null);
                  }}
                  className={`w-32 px-2.5 py-1.5 rounded-lg bg-surface-container-lowest border font-mono text-[13px] text-text-primary tabular-nums focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-primary-container ${
                    !isEndValid || hasInvalidRange
                      ? 'border-error/60'
                      : isResolved
                      ? 'border-tertiary'
                      : 'border-outline-variant'
                  }`}
                />
              </div>
            </div>

            <p className="text-[16px] leading-[26px] text-text-primary">{issue.text}</p>
          </div>

          {/* Concise Guidance Note */}
          {isResolved ? (
            <div className="flex items-center gap-2 px-1 text-tertiary">
              <CheckCircle2 className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
              <p className="text-[13px] font-medium">
                {issue.type === 'overlap' ? (
                  <>
                    {lang === 'bm' ? 'Masa mula dikemas kini kepada ' : 'Start time updated to '}
                    <span className="font-mono text-[12px] font-semibold tabular-nums">
                      {startValue}
                    </span>
                    {lang === 'bm' ? '. Tiada pertindihan.' : '. No overlap.'}
                  </>
                ) : (
                  t.rangeResolvedMsg
                )}
              </p>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-3 px-1">
              <div className="flex items-center gap-2 text-error">
                <Info className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                <p className="text-[13px] font-medium">
                  {validationError ? (
                    validationError
                  ) : issue.type === 'overlap' && issue.prevLineNumber !== null ? (
                    <>
                      {t.overlapGuidance(issue.prevLineNumber, issue.suggestedStartRaw)}{' '}
                      <span className="font-mono text-[12px] font-semibold tabular-nums">
                        {issue.suggestedStartRaw}
                      </span>
                    </>
                  ) : issue.type === 'invalid-range' ? (
                    <>
                      {t.invalidRangeGuidance(issue.suggestedEndRaw)}{' '}
                      <span className="font-mono text-[12px] font-semibold tabular-nums">
                        {issue.suggestedEndRaw}
                      </span>
                    </>
                  ) : (
                    <>
                      {t.malformedGuidance(issue.suggestedStartRaw)}{' '}
                      <span className="font-mono text-[12px] font-semibold tabular-nums">
                        {issue.suggestedStartRaw}
                      </span>
                    </>
                  )}
                </p>
              </div>

              <button
                type="button"
                onClick={handleApplySuggestion}
                className="text-[12px] font-medium text-primary hover:underline shrink-0 cursor-pointer whitespace-nowrap"
              >
                {t.useSuggestion}
              </button>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-outline-variant bg-surface-container-low/60 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-surface-container-high border border-outline-variant text-text-primary text-[14px] font-medium hover:bg-surface-container-highest transition-colors active:scale-95 whitespace-nowrap cursor-pointer"
          >
            {t.cancelBtn}
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-2 rounded-lg bg-primary-container text-on-primary-fixed text-[14px] font-medium hover:bg-primary transition-colors active:scale-95 shadow-sm whitespace-nowrap cursor-pointer"
          >
            {t.saveVerifyBtn}
          </button>
        </div>
      </div>
    </div>
  );
}

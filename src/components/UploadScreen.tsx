import { useRef, useState, type DragEvent } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  FolderOpen,
  Layers,
  Upload,
  Wrench,
} from 'lucide-react';
import { getCopy } from '../i18n/translations';
import type { Language } from '../types/subtitle';

interface UploadScreenProps {
  lang: Language;
  autoConvertClean: boolean;
  onToggleAutoConvert: (value: boolean) => void;
  existingFileCount: number;
  onFilesSelected: (files: FileList) => void;
  onLoadSampleBatch: () => void;
  onProceedToReview: () => void;
}

export function UploadScreen({
  lang,
  autoConvertClean,
  onToggleAutoConvert,
  existingFileCount,
  onFilesSelected,
  onLoadSampleBatch,
  onProceedToReview,
}: UploadScreenProps) {
  const t = getCopy(lang);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFilesSelected(e.dataTransfer.files);
    }
  };

  return (
    <main className="flex-1 flex flex-col items-center justify-center w-full max-w-7xl mx-auto px-6 py-12">
      <div className="w-full max-w-2xl mx-auto flex flex-col items-center text-center">
        {/* Hero Heading */}
        <h1 className="font-display text-[28px] leading-[36px] tracking-[-0.02em] font-semibold text-text-primary mb-3 text-balance">
          {t.heroTitle}
        </h1>
        <p className="text-[14px] leading-[22px] text-on-surface-variant max-w-lg mb-8">
          {t.heroSubtitle}
        </p>

        {/* Drag & Drop Card */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => fileInputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`w-full rounded-xl border-2 border-dashed p-10 sm:p-12 flex flex-col items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
            isDragging
              ? 'border-primary bg-primary-container/10'
              : 'bg-surface-container border-border-subtle hover:border-primary/60'
          }`}
        >
          <div
            className={`w-16 h-16 rounded-full bg-primary-container/20 text-primary flex items-center justify-center mb-5 transition-transform duration-200 ${
              isDragging ? 'scale-110' : ''
            }`}
          >
            <Upload className="w-8 h-8" aria-hidden="true" />
          </div>

          <p className="font-display text-[16px] leading-[24px] font-semibold text-text-primary mb-2">
            {t.dropTitle}
          </p>
          <p className="text-[13px] leading-[20px] text-on-surface-variant mb-6">
            {t.dropSubtitlePrefix}{' '}
            <span className="font-mono text-[12px] font-medium text-text-primary bg-surface-container-high border border-outline-variant/40 px-1.5 py-0.5 rounded">
              .SRT
            </span>{' '}
            {t.dropSubtitleSuffix}
          </p>

          <input
            ref={fileInputRef}
            type="file"
            accept=".srt"
            multiple
            className="hidden"
            onChange={(e) => {
              if (e.target.files && e.target.files.length > 0) {
                onFilesSelected(e.target.files);
                e.target.value = '';
              }
            }}
          />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              fileInputRef.current?.click();
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary-container text-on-primary-container text-[14px] font-semibold hover:bg-primary active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FolderOpen className="w-5 h-5" aria-hidden="true" />
            <span>{t.selectFilesBtn}</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onLoadSampleBatch();
            }}
            className="mt-4 text-[13px] font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-2 py-1 cursor-pointer"
          >
            {t.loadSampleBtn}
          </button>

          {existingFileCount > 0 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-6 w-full max-w-md bg-surface-container-high rounded-lg px-4 py-3 flex items-center justify-between gap-3 border border-border-subtle"
            >
              <div className="flex items-center gap-2.5 text-left min-w-0">
                <CheckCircle2 className="w-5 h-5 text-tertiary shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[14px] font-medium text-text-primary truncate tabular-nums">
                    {t.filesSelected(existingFileCount)}
                  </p>
                  <p className="text-[12px] text-on-surface-variant truncate">{t.readyToReview}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onProceedToReview}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-container/20 text-primary hover:bg-primary-container/30 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                <span>{t.proceedReviewBtn}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* Auto-Convert Toggle Row */}
        <div className="mt-6 w-full flex items-center justify-center">
          <label
            htmlFor="autoConvertToggle"
            className="inline-flex items-center gap-3.5 px-5 py-3 rounded-xl bg-surface-container border border-border-subtle/80 cursor-pointer select-none hover:bg-surface-container-high/60 transition-colors"
          >
            <div className="relative inline-flex items-center">
              <input
                id="autoConvertToggle"
                type="checkbox"
                checked={autoConvertClean}
                onChange={(e) => onToggleAutoConvert(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-surface-container-highest rounded-full peer peer-checked:bg-primary-container transition-colors duration-200 after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-text-primary after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5" />
            </div>
            <span className="text-[14px] font-medium text-on-surface">
              {t.autoConvertLabel}
            </span>
          </label>
        </div>

        {/* Subtle Workflow Highlights */}
        <div className="mt-12 w-full grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <div className="bg-surface-container rounded-xl p-4 border border-border-subtle/70">
            <div className="flex items-center gap-2 mb-1.5">
              <Wrench className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <h2 className="text-[14px] font-medium text-text-primary">{t.highlight1Title}</h2>
            </div>
            <p className="text-[13px] leading-[20px] text-on-surface-variant">{t.highlight1Desc}</p>
          </div>

          <div className="bg-surface-container rounded-xl p-4 border border-border-subtle/70">
            <div className="flex items-center gap-2 mb-1.5">
              <Layers className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <h2 className="text-[14px] font-medium text-text-primary">{t.highlight2Title}</h2>
            </div>
            <p className="text-[13px] leading-[20px] text-on-surface-variant">{t.highlight2Desc}</p>
          </div>

          <div className="bg-surface-container rounded-xl p-4 border border-border-subtle/70">
            <div className="flex items-center gap-2 mb-1.5">
              <BadgeCheck className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <h2 className="text-[14px] font-medium text-text-primary">{t.highlight3Title}</h2>
            </div>
            <p className="text-[13px] leading-[20px] text-on-surface-variant">
              {t.highlight3Prefix}{' '}
              <span className="font-mono text-[12px] text-text-primary">.VTT</span> {t.highlight3Desc}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

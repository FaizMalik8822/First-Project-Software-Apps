import { useState } from 'react';
import {
  BadgeCheck,
  Check,
  CheckCircle2,
  Download,
  FileText,
  FolderArchive,
  RotateCcw,
} from 'lucide-react';
import { getCopy } from '../i18n/translations';
import type { Language, SubtitleFileItem } from '../types/subtitle';
import {
  computeNewFilename,
  formatFileSize,
  originalNameToVtt,
} from '../utils/subtitleEngine';

interface CompleteScreenProps {
  lang: Language;
  files: SubtitleFileItem[];
  keepOriginalNames: boolean;
  prefix: string;
  startNumber: string;
  onDownloadSingle: (file: SubtitleFileItem, newFilename: string) => void;
  onDownloadAllZip: () => void;
  onStartNewBatch: () => void;
}

export function CompleteScreen({
  lang,
  files,
  keepOriginalNames,
  prefix,
  startNumber,
  onDownloadSingle,
  onDownloadAllZip,
  onStartNewBatch,
}: CompleteScreenProps) {
  const t = getCopy(lang);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const totalCleanedSymbols = files.reduce((acc, f) => acc + f.cleanedSymbolsCount, 0);

  const handleSingleClick = (file: SubtitleFileItem, newFilename: string) => {
    onDownloadSingle(file, newFilename);
    setDownloadedId(file.id);
    window.setTimeout(() => {
      setDownloadedId((current) => (current === file.id ? null : current));
    }, 1500);
  };

  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-10 flex items-center justify-center">
      <section
        aria-labelledby="success-heading"
        className="w-full max-w-2xl bg-surface-container border border-outline-variant rounded-xl shadow-lg p-8"
      >
        {/* Success Header */}
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-tertiary/15 flex items-center justify-center mb-5">
            <CheckCircle2 className="w-9 h-9 text-tertiary" aria-hidden="true" />
          </div>

          <h1
            id="success-heading"
            className="font-display text-[28px] leading-[36px] tracking-[-0.02em] font-semibold text-text-primary mb-2 text-balance tabular-nums"
          >
            {t.doneHeading(files.length)}
          </h1>

          <p className="text-[14px] leading-[22px] text-on-surface-variant max-w-lg mb-7 tabular-nums">
            {t.doneSubtitle(totalCleanedSymbols, keepOriginalNames)}
          </p>

          {/* Action Buttons Side by Side */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto mb-8">
            <button
              type="button"
              onClick={onDownloadAllZip}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary-container hover:bg-primary text-on-primary-container text-[14px] font-semibold shadow-sm active:scale-95 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-surface-container whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FolderArchive className="w-5 h-5" aria-hidden="true" />
              <span>{t.downloadAllZip}</span>
            </button>

            <button
              type="button"
              onClick={onStartNewBatch}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-surface-container-high border border-outline-variant hover:bg-surface-container-highest text-text-primary text-[14px] font-medium active:scale-95 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-surface-container whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-5 h-5 text-on-surface-variant" aria-hidden="true" />
              <span>{t.convertNewBatch}</span>
            </button>
          </div>
        </div>

        {/* Divider & File List Header */}
        <div className="border-t border-outline-variant pt-5">
          <div className="flex items-center justify-between gap-3 mb-3 px-1">
            <span className="text-[12px] font-medium text-on-surface-variant tabular-nums">
              {t.convertedFilesHeader(files.length)}
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-tertiary/15 text-tertiary text-[11px] font-semibold whitespace-nowrap">
              <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.validVttBadge}</span>
            </span>
          </div>

          {/* Scrollable List of Converted Files */}
          <div className="border border-outline-variant rounded-lg bg-surface-container-low max-h-64 overflow-y-auto custom-scrollbar divide-y divide-outline-variant">
            {files.map((file, idx) => {
              const newFilename = keepOriginalNames
                ? originalNameToVtt(file.originalName)
                : computeNewFilename(prefix, startNumber, idx);
              const isJustDownloaded = downloadedId === file.id;

              return (
                <div
                  key={file.id}
                  className="flex items-center justify-between gap-3 px-4 py-3 bg-surface-container-low hover:bg-surface-container-high transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <FileText className="w-[18px] h-[18px] text-on-surface-variant shrink-0" aria-hidden="true" />
                    <span className="font-mono text-[13px] text-on-surface truncate">
                      {newFilename}{' '}
                      <span className="text-text-muted tabular-nums">
                        ({formatFileSize(file.vttSizeBytes)})
                      </span>
                    </span>
                  </div>

                  <button
                    type="button"
                    aria-label={`Download ${newFilename}`}
                    onClick={() => handleSingleClick(file, newFilename)}
                    className={`shrink-0 p-1.5 rounded-lg active:scale-95 transition-all duration-150 cursor-pointer ${
                      isJustDownloaded
                        ? 'text-tertiary bg-tertiary/10'
                        : 'text-on-surface-variant hover:text-primary hover:bg-primary-container/20'
                    }`}
                  >
                    {isJustDownloaded ? (
                      <Check className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <Download className="w-5 h-5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

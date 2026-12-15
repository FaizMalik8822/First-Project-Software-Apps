import { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  FolderOpen,
  Info,
  PencilLine,
  Plus,
  Wrench,
} from 'lucide-react';
import { getCopy } from '../i18n/translations';
import type { Language, SubtitleFileItem } from '../types/subtitle';
import { computeNewFilename, originalNameToVtt } from '../utils/subtitleEngine';

interface ReviewScreenProps {
  lang: Language;
  files: SubtitleFileItem[];
  keepOriginalNames: boolean;
  onToggleKeepOriginalNames: (value: boolean) => void;
  prefix: string;
  startNumber: string;
  onChangePrefix: (value: string) => void;
  onChangeStartNumber: (value: string) => void;
  onAddFiles: (files: FileList) => void;
  onOpenFixModal: (fileId: string) => void;
  onBack: () => void;
  onConvertAll: () => void;
}

export function ReviewScreen({
  lang,
  files,
  keepOriginalNames,
  onToggleKeepOriginalNames,
  prefix,
  startNumber,
  onChangePrefix,
  onChangeStartNumber,
  onAddFiles,
  onOpenFixModal,
  onBack,
  onConvertAll,
}: ReviewScreenProps) {
  const t = getCopy(lang);
  const [showAll, setShowAll] = useState(false);
  const addInputRef = useRef<HTMLInputElement | null>(null);

  const totalCount = files.length;
  const cleanCount = files.filter((f) => f.status === 'clean' || f.status === 'fixed').length;
  const autoCleanedCount = files.filter((f) => f.status === 'auto-cleaned').length;
  const errorCount = files.filter((f) => f.status === 'error').length;
  const readyCount = totalCount - errorCount;

  const visibleFiles = showAll ? files : files.slice(0, 5);
  const previewFilename = keepOriginalNames
    ? files[0]
      ? originalNameToVtt(files[0].originalName)
      : 'subtitle.vtt'
    : computeNewFilename(prefix, startNumber, 0);

  return (
    <>
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-8 pb-28 space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="font-display text-[22px] leading-[30px] tracking-[-0.01em] font-semibold text-text-primary">
              {t.reviewTitle}
            </h1>
            <p className="text-[13px] leading-[20px] text-on-surface-variant mt-0.5">
              {t.reviewSubtitle}
            </p>
          </div>
          <div className="shrink-0">
            <input
              ref={addInputRef}
              type="file"
              accept=".srt"
              multiple
              className="hidden"
              onChange={(e) => {
                if (e.target.files && e.target.files.length > 0) {
                  onAddFiles(e.target.files);
                  e.target.value = '';
                }
              }}
            />
            <button
              type="button"
              onClick={() => addInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-outline-variant bg-surface-container text-on-surface text-[13px] font-medium hover:bg-surface-container-high transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4 text-primary" aria-hidden="true" />
              <span>{t.addMoreFiles}</span>
            </button>
          </div>
        </div>

        {/* Top Section: 4 Horizontal Summary Cards */}
        <section
          aria-label="File Batch Summary"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {/* Card 1: Total Files */}
          <div className="bg-surface-container border border-outline-variant rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-[12px] font-medium text-on-surface-variant">{t.totalFilesLabel}</p>
              <p className="font-display text-[18px] leading-[26px] font-semibold text-text-primary mt-1 tracking-normal">
                {t.totalFilesValue(totalCount)}
              </p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-on-surface-variant shrink-0">
              <FolderOpen className="w-5 h-5" aria-hidden="true" />
            </div>
          </div>

          {/* Card 2: Ready to Convert */}
          <div className="bg-surface-container border border-outline-variant rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-[12px] font-medium text-on-surface-variant">
                {t.readyToConvertLabel}
              </p>
              <p className="font-display text-[18px] leading-[26px] font-semibold text-tertiary mt-1 tracking-normal">
                {t.readyToConvertValue(cleanCount)}
              </p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-tertiary/15 flex items-center justify-center text-tertiary shrink-0">
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
            </div>
          </div>

          {/* Card 3: Auto-Repaired */}
          <div className="bg-surface-container border border-outline-variant rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-[12px] font-medium text-on-surface-variant">
                {t.autoRepairedLabel}
              </p>
              <p className="font-display text-[18px] leading-[26px] font-semibold text-secondary mt-1 tracking-normal">
                {t.autoRepairedValue(autoCleanedCount)}
              </p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-secondary/15 flex items-center justify-center text-secondary shrink-0">
              <Wrench className="w-5 h-5" aria-hidden="true" />
            </div>
          </div>

          {/* Card 4: Action Required */}
          <div className="bg-surface-container border border-outline-variant rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-[12px] font-medium text-on-surface-variant">
                {t.actionRequiredLabel}
              </p>
              <p
                className={`font-display text-[18px] leading-[26px] font-semibold mt-1 tracking-normal ${
                  errorCount > 0 ? 'text-error' : 'text-tertiary'
                }`}
              >
                {errorCount > 0 ? t.actionRequiredValue(errorCount) : t.allClearValue}
              </p>
            </div>
            <div
              className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                errorCount > 0 ? 'bg-error/15 text-error' : 'bg-tertiary/15 text-tertiary'
              }`}
            >
              {errorCount > 0 ? (
                <AlertCircle className="w-5 h-5" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              )}
            </div>
          </div>
        </section>

        {/* Panel: Output Naming / Batch Rename */}
        <section
          aria-labelledby="batch-rename-heading"
          className="bg-surface-container border border-outline-variant rounded-xl p-6"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-4 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <PencilLine className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                  <h2
                    id="batch-rename-heading"
                    className="font-display text-[16px] leading-[24px] font-semibold text-text-primary"
                  >
                    {t.batchRenameTitle}
                  </h2>
                </div>

                <label
                  htmlFor="keepOriginalToggle"
                  className="inline-flex items-center gap-3 cursor-pointer select-none"
                >
                  <div className="relative inline-flex items-center">
                    <input
                      id="keepOriginalToggle"
                      type="checkbox"
                      checked={keepOriginalNames}
                      onChange={(e) => onToggleKeepOriginalNames(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-10 h-5 bg-surface-container-highest rounded-full peer peer-checked:bg-primary-container transition-colors duration-200 after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-text-primary after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-5" />
                  </div>
                  <span className="text-[13px] font-medium text-on-surface">
                    {t.keepOriginalNamesLabel}
                  </span>
                </label>
              </div>

              {keepOriginalNames ? (
                <p className="text-[13px] text-on-surface-variant">
                  {t.keepOriginalNamesHint}
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="prefixInput"
                      className="block text-[12px] font-medium text-on-surface-variant mb-1.5"
                    >
                      {t.prefixLabel}
                    </label>
                    <input
                      id="prefixInput"
                      type="text"
                      value={prefix}
                      onChange={(e) => onChangePrefix(e.target.value)}
                      className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3.5 py-2 font-mono text-[13px] text-text-primary focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="startNumberInput"
                      className="block text-[12px] font-medium text-on-surface-variant mb-1.5"
                    >
                      {t.startNumberLabel}
                    </label>
                    <input
                      id="startNumberInput"
                      type="text"
                      inputMode="numeric"
                      value={startNumber}
                      onChange={(e) => onChangeStartNumber(e.target.value.replace(/[^\d]/g, ''))}
                      className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3.5 py-2 font-mono text-[13px] text-text-primary tabular-nums focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Live Preview Box */}
            <div className="lg:w-80 bg-surface-container-high border border-outline-variant rounded-lg p-4 flex flex-col justify-center">
              <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider">
                {t.livePreviewLabel}
              </span>
              <div className="mt-1.5 flex items-center gap-2 min-w-0">
                <Eye className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <code className="font-mono text-[13px] text-primary font-medium truncate">
                  {previewFilename}
                </code>
              </div>
            </div>
          </div>
        </section>

        {/* File List Table */}
        <section
          aria-label="Subtitle File List"
          className="bg-surface-container border border-outline-variant rounded-xl overflow-hidden"
        >
          <div className="px-6 py-4 border-b border-outline-variant flex items-center justify-between gap-4 bg-surface-container">
            <h2 className="font-display text-[16px] leading-[24px] font-semibold text-text-primary tabular-nums">
              {t.fileListTitle(totalCount)}
            </h2>
            <span className="text-[12px] font-medium text-on-surface-variant">
              {t.sortedByUpload}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-high border-b border-outline-variant">
                  <th
                    scope="col"
                    className="px-6 py-3 text-[12px] font-medium text-on-surface-variant"
                  >
                    {t.colOriginalName}
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-[12px] font-medium text-on-surface-variant"
                  >
                    {t.colNewName}
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-[12px] font-medium text-on-surface-variant"
                  >
                    {t.colStatus}
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-[12px] font-medium text-on-surface-variant text-right"
                  >
                    {t.colAction}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {visibleFiles.map((file, idx) => {
                  const newFilename = keepOriginalNames
                    ? originalNameToVtt(file.originalName)
                    : computeNewFilename(prefix, startNumber, idx);
                  const isError = file.status === 'error';

                  return (
                    <tr
                      key={file.id}
                      className={
                        isError
                          ? 'bg-error-container/20 hover:bg-error-container/30 transition-colors'
                          : 'hover:bg-surface-container-high/50 transition-colors'
                      }
                    >
                      <td className="px-6 py-3.5 font-mono text-[13px] text-on-surface-variant whitespace-nowrap">
                        {file.originalName}
                      </td>
                      <td className="px-6 py-3.5 font-mono text-[13px] text-text-primary font-medium whitespace-nowrap">
                        {newFilename}
                      </td>
                      <td className="px-6 py-3.5 whitespace-nowrap">
                        {file.status === 'clean' && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-tertiary/15 text-tertiary text-[11px] font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{t.statusClean}</span>
                          </span>
                        )}
                        {file.status === 'fixed' && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-tertiary/15 text-tertiary text-[11px] font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{t.statusFixed}</span>
                          </span>
                        )}
                        {file.status === 'auto-cleaned' && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-secondary/15 text-secondary text-[11px] font-semibold tabular-nums">
                            <Wrench className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{t.statusSymbolsCleaned(file.cleanedSymbolsCount)}</span>
                          </span>
                        )}
                        {file.status === 'error' && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-error/15 text-error text-[11px] font-semibold tabular-nums">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{t.statusTimecodeError(file.issues.length)}</span>
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-3.5 text-right whitespace-nowrap">
                        {isError ? (
                          <button
                            type="button"
                            onClick={() => onOpenFixModal(file.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-error/40 bg-surface-container-high text-error text-[12px] font-medium hover:bg-error/20 active:scale-[0.98] transition-all duration-150 cursor-pointer"
                          >
                            <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t.fixBtn}</span>
                          </button>
                        ) : (
                          <span className="text-[12px] font-medium text-on-surface-variant">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {totalCount > 5 && (
            <div className="px-6 py-3 bg-surface-container-high/50 border-t border-outline-variant flex items-center justify-between gap-4">
              <span className="text-[13px] text-on-surface-variant tabular-nums">
                {t.showingOf(visibleFiles.length, totalCount)}
              </span>
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="text-[12px] font-medium text-primary hover:underline cursor-pointer whitespace-nowrap"
              >
                {showAll ? t.showFewerFiles : t.viewAllFiles(totalCount)}
              </button>
            </div>
          )}
        </section>
      </main>

      {/* Sticky Bottom Action Bar */}
      <footer className="fixed bottom-0 inset-x-0 z-30 bg-surface-container-low border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <div className="hidden sm:flex items-center gap-2 text-on-surface-variant text-[13px] tabular-nums">
            <Info
              className={`w-[18px] h-[18px] shrink-0 ${
                errorCount === 0 ? 'text-tertiary' : 'text-secondary'
              }`}
              aria-hidden="true"
            />
            <span>
              {errorCount === 0
                ? t.footerAllReadyInfo(totalCount)
                : t.footerReadyInfo(readyCount, totalCount)}
            </span>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <button
              type="button"
              onClick={onBack}
              className="px-4 py-2 rounded-lg border border-outline-variant bg-surface-container text-text-primary text-[14px] font-medium hover:bg-surface-container-high active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.backBtn}
            </button>

            <button
              type="button"
              onClick={onConvertAll}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-primary-hover text-white text-[14px] font-medium hover:bg-primary-container hover:text-on-primary-container active:scale-[0.98] transition-all duration-150 shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="tabular-nums">{t.convertAllBtn(totalCount)}</span>
              <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}

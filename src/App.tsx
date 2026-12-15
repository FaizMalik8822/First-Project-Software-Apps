import { useCallback, useEffect, useRef, useState } from 'react';
import JSZip from 'jszip';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { CompleteScreen } from './components/CompleteScreen';
import { QuickErrorModal } from './components/QuickErrorModal';
import { ReviewScreen } from './components/ReviewScreen';
import { TopNav } from './components/TopNav';
import { UploadScreen } from './components/UploadScreen';
import { getCopy } from './i18n/translations';
import type { Language, SubtitleFileItem, WorkflowStep } from './types/subtitle';
import { createSampleDramaBatch } from './utils/sampleBatch';
import {
  buildSubtitleFileItem,
  computeNewFilename,
  originalNameToVtt,
  updateCueTimecodes,
} from './utils/subtitleEngine';

interface ToastState {
  message: string;
  tone: 'success' | 'error';
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [step, setStep] = useState<WorkflowStep>('upload');
  const [autoConvertClean, setAutoConvertClean] = useState(true);
  const [files, setFiles] = useState<SubtitleFileItem[]>([]);
  const [keepOriginalNames, setKeepOriginalNames] = useState(true);
  const [prefix, setPrefix] = useState('CintaDiSebalikAwan_EP');
  const [startNumber, setStartNumber] = useState('01');
  const [editingFileId, setEditingFileId] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const t = getCopy(lang);

  useEffect(() => {
    document.documentElement.lang = lang === 'bm' ? 'ms' : 'en';
    document.title = t.appTitle;
  }, [lang, t.appTitle]);

  const showToast = useCallback((message: string, tone: 'success' | 'error' = 'success') => {
    setToast({ message, tone });
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 2800);
  }, []);

  const parseAndLoadFiles = useCallback(
    async (fileList: FileList, append = false) => {
      const srtFiles = Array.from(fileList).filter((f) =>
        f.name.toLowerCase().endsWith('.srt')
      );

      if (srtFiles.length === 0) {
        showToast(t.invalidFileToast, 'error');
        return;
      }

      const maxAllowed = 50;
      const availableSlots = append ? Math.max(0, maxAllowed - files.length) : maxAllowed;
      const slice = srtFiles.slice(0, availableSlots);

      const parsed = await Promise.all(
        slice.map(async (file, idx) => {
          const text = await file.text();
          return buildSubtitleFileItem(
            `file-${Date.now()}-${idx}-${file.name}`,
            file.name,
            text,
            file.size
          );
        })
      );

      setFiles((prev) => (append ? [...prev, ...parsed] : parsed));

      // Infer clean prefix from first filename if user uploaded custom files and hasn't customized prefix
      if (!append && parsed.length > 0) {
        const firstBase = parsed[0].originalName.replace(/\.srt$/i, '');
        if (/^ep\d+/i.test(firstBase)) {
          setPrefix('CintaDiSebalikAwan_EP');
        } else {
          const stripped = firstBase.replace(/[\s_-]*\d+$/, '');
          setPrefix(stripped ? `${stripped}_EP` : 'SubBatch_EP');
        }
      }

      setStep('review');
    },
    [files.length, showToast, t.invalidFileToast]
  );

  const handleLoadSampleBatch = useCallback(() => {
    const sample = createSampleDramaBatch(lang);
    setFiles(sample);
    setPrefix('CintaDiSebalikAwan_EP');
    setStartNumber('01');
    setStep('review');
  }, [lang]);

  const handleSaveCue = useCallback(
    (fileId: string, cueIndex: number, newStart: string, newEnd: string) => {
      setFiles((prev) =>
        prev.map((file) =>
          file.id === fileId
            ? updateCueTimecodes(file, cueIndex, newStart, newEnd)
            : file
        )
      );
      setEditingFileId(null);
    },
    []
  );

  const handleConvertAll = useCallback(() => {
    const firstErrorFile = files.find((f) => f.status === 'error');
    if (firstErrorFile) {
      setEditingFileId(firstErrorFile.id);
      showToast(t.fixBeforeConvertToast, 'error');
      return;
    }
    setStep('done');
  }, [files, showToast, t.fixBeforeConvertToast]);

  const triggerDownload = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleDownloadSingle = useCallback(
    (file: SubtitleFileItem, newFilename: string) => {
      const blob = new Blob([file.vttContent], { type: 'text/vtt;charset=utf-8' });
      triggerDownload(blob, newFilename);
      showToast(t.downloadingToast(newFilename), 'success');
    },
    [showToast, t]
  );

  const handleDownloadAllZip = useCallback(async () => {
    const zip = new JSZip();
    files.forEach((file, idx) => {
      const newFilename = keepOriginalNames
        ? originalNameToVtt(file.originalName)
        : computeNewFilename(prefix, startNumber, idx);
      zip.file(newFilename, file.vttContent);
    });

    const cleanPrefix = keepOriginalNames
      ? 'SubBatch'
      : (prefix.trim() || 'SubBatch').replace(/_+$/, '');
    const zipName = t.zipFilename(cleanPrefix, files.length);
    const blob = await zip.generateAsync({ type: 'blob' });
    triggerDownload(blob, zipName);
    showToast(t.downloadingToast(zipName), 'success');
  }, [files, keepOriginalNames, prefix, startNumber, showToast, t]);

  const handleStartNewBatch = useCallback(() => {
    setFiles([]);
    setEditingFileId(null);
    setStep('upload');
    showToast(t.preparingNewBatchToast, 'success');
  }, [showToast, t.preparingNewBatchToast]);

  const handleResetHome = useCallback(() => {
    setEditingFileId(null);
    setStep('upload');
  }, []);

  const editingFile = editingFileId
    ? files.find((f) => f.id === editingFileId) ?? null
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      <TopNav
        lang={lang}
        onChangeLang={setLang}
        step={step}
        hasFiles={files.length > 0}
        onNavigateStep={setStep}
        onResetHome={handleResetHome}
      />

      {step === 'upload' && (
        <UploadScreen
          lang={lang}
          autoConvertClean={autoConvertClean}
          onToggleAutoConvert={setAutoConvertClean}
          existingFileCount={files.length}
          onFilesSelected={(fileList) => parseAndLoadFiles(fileList, false)}
          onLoadSampleBatch={handleLoadSampleBatch}
          onProceedToReview={() => setStep('review')}
        />
      )}

      {step === 'review' && (
        <ReviewScreen
          lang={lang}
          files={files}
          keepOriginalNames={keepOriginalNames}
          onToggleKeepOriginalNames={setKeepOriginalNames}
          prefix={prefix}
          startNumber={startNumber}
          onChangePrefix={setPrefix}
          onChangeStartNumber={setStartNumber}
          onAddFiles={(fileList) => parseAndLoadFiles(fileList, true)}
          onOpenFixModal={(fileId) => setEditingFileId(fileId)}
          onBack={() => setStep('upload')}
          onConvertAll={handleConvertAll}
        />
      )}

      {step === 'done' && (
        <CompleteScreen
          lang={lang}
          files={files}
          keepOriginalNames={keepOriginalNames}
          prefix={prefix}
          startNumber={startNumber}
          onDownloadSingle={handleDownloadSingle}
          onDownloadAllZip={handleDownloadAllZip}
          onStartNewBatch={handleStartNewBatch}
        />
      )}

      {editingFile && (
        <QuickErrorModal
          lang={lang}
          file={editingFile}
          onClose={() => setEditingFileId(null)}
          onSaveCue={handleSaveCue}
        />
      )}

      {/* Subtle Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-lg bg-surface-container-highest text-text-primary border border-outline-variant shadow-xl text-[13px] transition-all duration-200"
        >
          {toast.tone === 'error' ? (
            <AlertCircle className="w-[18px] h-[18px] text-error shrink-0" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="w-[18px] h-[18px] text-tertiary shrink-0" aria-hidden="true" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}

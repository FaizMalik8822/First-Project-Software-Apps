import type { Language } from '../types/subtitle';

export const translations = {
  en: {
    appTitle: 'SubBatch — Convert .SRT to .VTT',
    step1: '1. Upload',
    step2: '2. Review & Rename',
    step3: '3. Done',
    heroTitle: 'Convert multiple .SRT files to .VTT in seconds',
    heroSubtitle:
      'Designed for drama subtitle coordinators. Upload up to 50 episode files at once for automatic cleanup and standard conversion.',
    dropTitle: 'Drag & drop up to 50 .srt files here',
    dropSubtitlePrefix: 'Supports',
    dropSubtitleSuffix: '(UTF-8 / ANSI) up to 50 files per session',
    selectFilesBtn: 'Select .SRT Files',
    loadSampleBtn: 'Load 15 sample drama .SRT files',
    filesSelected: (n: number) => `${n} .SRT ${n === 1 ? 'file' : 'files'} selected`,
    readyToReview: 'Ready to review and convert',
    readyBadge: 'Ready',
    proceedReviewBtn: 'Continue to Review',
    autoConvertLabel: 'Auto-Convert files without major errors',
    highlight1Title: 'Automatic Cleanup',
    highlight1Desc: 'Automatically fixes overlapping timestamps and BOM characters.',
    highlight2Title: 'Batch Processing',
    highlight2Desc: 'Manage up to 50 episode files in one calm workflow.',
    highlight3Title: 'WebVTT Standard',
    highlight3Desc: 'output ready for modern video players.',
    highlight3Prefix: 'Clean',
    invalidFileToast: 'Only .SRT files are supported (max 50 files per batch).',

    reviewTitle: 'Review & Bulk Rename',
    reviewSubtitle:
      'Verify .SRT file statuses and set a uniform naming format before converting to .VTT.',
    addMoreFiles: 'Add More .SRT',
    totalFilesLabel: 'Total Files',
    totalFilesValue: (n: number) => `${n} ${n === 1 ? 'File' : 'Files'} Uploaded`,
    readyToConvertLabel: 'Ready to Convert',
    readyToConvertValue: (n: number) => `${n} Clean`,
    autoRepairedLabel: 'Auto-Repaired',
    autoRepairedValue: (n: number) => `${n} Auto-Cleaned`,
    actionRequiredLabel: 'Action Required',
    actionRequiredValue: (n: number) => `${n} Needs Review`,
    allClearValue: '0 Errors',
    batchRenameTitle: 'Output Naming',
    keepOriginalNamesLabel: 'Follow original filename (.vtt)',
    keepOriginalNamesHint: 'Each converted file keeps its original .SRT filename.',
    prefixLabel: 'Filename Prefix',
    startNumberLabel: 'Starting Number',
    livePreviewLabel: 'Live Preview',
    fileListTitle: (n: number) => `File List (${n})`,
    sortedByUpload: 'Sorted by upload order',
    colOriginalName: 'Original Name (.srt)',
    colNewName: 'New Name (.vtt)',
    colStatus: 'Status',
    colAction: 'Action',
    statusClean: 'Clean',
    statusFixed: 'Fixed',
    statusSymbolsCleaned: (n: number) => `${n} ${n === 1 ? 'symbol' : 'symbols'} cleaned`,
    statusTimecodeError: (n: number) => `${n} Timecode ${n === 1 ? 'Error' : 'Errors'}`,
    fixBtn: 'Fix',
    showingOf: (shown: number, total: number) => `Showing ${shown} of ${total} files`,
    viewAllFiles: (total: number) => `View all ${total} files`,
    showFewerFiles: 'Show first 5 files',
    footerReadyInfo: (ready: number, total: number) =>
      `${ready} of ${total} files ready for automatic conversion.`,
    footerAllReadyInfo: (total: number) =>
      `All ${total} files verified and ready for conversion.`,
    backBtn: 'Back',
    convertAllBtn: (n: number) => `Convert All to .VTT (${n} ${n === 1 ? 'File' : 'Files'})`,
    fixBeforeConvertToast: 'Please fix the remaining timecode error before converting.',

    modalFixTitle: (filename: string, count: number) =>
      `Fix Error — ${filename} (${count} ${count === 1 ? 'issue' : 'issues'} found)`,
    lineLabel: (n: number) => `Line ${n}`,
    overlappingBadge: 'Overlapping',
    invalidRangeBadge: 'Invalid Range',
    malformedBadge: 'Invalid Format',
    overlapGuidance: (prevLine: number, suggestion: string) =>
      `Start time overlaps with line ${prevLine}. Suggestion:`,
    invalidRangeGuidance: (suggestion: string) =>
      `End time must be after start time. Suggestion:`,
    malformedGuidance: (suggestion: string) =>
      `Invalid timecode format (HH:MM:SS,mmm). Suggestion:`,
    useSuggestion: 'Use Suggestion',
    overlapResolvedMsg: (val: string) =>
      `Start time updated to ${val}. No overlap.`,
    rangeResolvedMsg: 'Timecode range verified. Ready to save.',
    cancelBtn: 'Cancel',
    saveVerifyBtn: 'Save & Verify',
    invalidInputError: 'Enter valid HH:MM:SS,mmm timecodes with end after start.',

    doneHeading: (n: number) => `Done! ${n} .VTT ${n === 1 ? 'file' : 'files'} ready to download`,
    doneSubtitle: (cleanedTotal: number, keepOriginal: boolean) =>
      cleanedTotal > 0
        ? `${
            keepOriginal
              ? 'All original filenames have been preserved'
              : 'All filenames have been standardized'
          } and ${cleanedTotal} strange ${cleanedTotal === 1 ? 'symbol was' : 'symbols were'} cleaned automatically.`
        : keepOriginal
        ? 'All files kept their original names and were converted cleanly to WebVTT.'
        : 'All filenames have been standardized and converted cleanly to WebVTT.',
    downloadAllZip: 'Download All (.ZIP)',
    convertNewBatch: 'Convert New Batch',
    convertedFilesHeader: (n: number) => `Converted Files (${n})`,
    validVttBadge: 'Valid .VTT Format',
    downloadingToast: (filename: string) => `Downloading ${filename}...`,
    preparingNewBatchToast: 'Preparing upload space for a new batch...',
    zipFilename: (prefix: string, n: number) => `${prefix}_VTT_${n}Files.zip`,
  },
  bm: {
    appTitle: 'SubBatch — Tukar Fail .SRT ke .VTT',
    step1: '1. Muat Naik',
    step2: '2. Semak & Namakan',
    step3: '3. Selesai',
    heroTitle: 'Tukar banyak fail .SRT ke .VTT dalam beberapa saat',
    heroSubtitle:
      'Direka untuk penyelaras sarikata drama. Muat naik sehingga 50 fail episod serentak untuk pembersihan automatik dan penukaran piawai.',
    dropTitle: 'Seret & lepas sehingga 50 fail .srt di sini',
    dropSubtitlePrefix: 'Sokongan format',
    dropSubtitleSuffix: '(UTF-8 / ANSI) sehingga 50 fail setiap sesi',
    selectFilesBtn: 'Pilih Fail .SRT',
    loadSampleBtn: 'Muat 15 fail .SRT contoh drama',
    filesSelected: (n: number) => `${n} fail .SRT dipilih`,
    readyToReview: 'Sedia untuk disemak dan ditukar',
    readyBadge: 'Sedia',
    proceedReviewBtn: 'Teruskan ke Semakan',
    autoConvertLabel: 'Auto-Convert fail tanpa error besar',
    highlight1Title: 'Pembersihan Automatik',
    highlight1Desc: 'Membaiki kod masa bertindih dan aksara BOM secara automatik.',
    highlight2Title: 'Proses Kelompok',
    highlight2Desc: 'Urus sehingga 50 fail episod dalam satu aliran kerja yang tenang.',
    highlight3Title: 'Piawaian WebVTT',
    highlight3Desc: 'bersih yang sedia untuk pemain video moden.',
    highlight3Prefix: 'Output',
    invalidFileToast: 'Hanya fail .SRT disokong (maksimum 50 fail setiap sesi).',

    reviewTitle: 'Semakan & Namakan Semula Pukal',
    reviewSubtitle:
      'Sahkan status fail .SRT dan tetapkan format penamaan serentak sebelum penukaran ke .VTT.',
    addMoreFiles: 'Tambah Fail .SRT',
    totalFilesLabel: 'Jumlah Fail',
    totalFilesValue: (n: number) => `${n} Fail Dimuat Naik`,
    readyToConvertLabel: 'Sedia Ditukar',
    readyToConvertValue: (n: number) => `${n} Bersih`,
    autoRepairedLabel: 'Pembaikan Automatik',
    autoRepairedValue: (n: number) => `${n} Auto-Bersih`,
    actionRequiredLabel: 'Tindakan Diperlukan',
    actionRequiredValue: (n: number) => `${n} Perlu Semakan`,
    allClearValue: '0 Error',
    batchRenameTitle: 'Penamaan Fail Output',
    keepOriginalNamesLabel: 'Ikut nama fail asal (.vtt)',
    keepOriginalNamesHint: 'Setiap fail yang ditukar mengekalkan nama asal fail .SRT.',
    prefixLabel: 'Awalan Nama Fail',
    startNumberLabel: 'Nombor Mula',
    livePreviewLabel: 'Pratonton Langsung',
    fileListTitle: (n: number) => `Senarai Fail (${n})`,
    sortedByUpload: 'Susunan mengikut turutan muat naik',
    colOriginalName: 'Nama Asal (.srt)',
    colNewName: 'Nama Baru (.vtt)',
    colStatus: 'Status',
    colAction: 'Tindakan',
    statusClean: 'Bersih',
    statusFixed: 'Dibaiki',
    statusSymbolsCleaned: (n: number) => `${n} simbol dibersihkan`,
    statusTimecodeError: (n: number) => `${n} Error Timecode`,
    fixBtn: 'Baiki',
    showingOf: (shown: number, total: number) => `Menunjukkan ${shown} daripada ${total} fail`,
    viewAllFiles: (total: number) => `Lihat semua ${total} fail`,
    showFewerFiles: 'Lihat 5 fail pertama',
    footerReadyInfo: (ready: number, total: number) =>
      `${ready} daripada ${total} fail sedia untuk penukaran automatik.`,
    footerAllReadyInfo: (total: number) =>
      `Semua ${total} fail telah disahkan dan sedia untuk penukaran.`,
    backBtn: 'Kembali',
    convertAllBtn: (n: number) => `Tukar Semua ke .VTT (${n} Fail)`,
    fixBeforeConvertToast: 'Sila baiki error timecode sebelum menukar ke .VTT.',

    modalFixTitle: (filename: string, count: number) =>
      `Baiki Error — ${filename} (${count} masalah ditemui)`,
    lineLabel: (n: number) => `Baris ${n}`,
    overlappingBadge: 'Bertindih',
    invalidRangeBadge: 'Julat Tidak Sah',
    malformedBadge: 'Format Tidak Sah',
    overlapGuidance: (prevLine: number, suggestion: string) =>
      `Masa mula bertindih dengan baris ${prevLine}. Cadangan:`,
    invalidRangeGuidance: (suggestion: string) =>
      `Masa tamat mesti selepas masa mula. Cadangan:`,
    malformedGuidance: (suggestion: string) =>
      `Format kod masa tidak sah (HH:MM:SS,mmm). Cadangan:`,
    useSuggestion: 'Guna Cadangan',
    overlapResolvedMsg: (val: string) =>
      `Masa mula dikemas kini kepada ${val}. Tiada pertindihan.`,
    rangeResolvedMsg: 'Julat masa disahkan. Sedia untuk disimpan.',
    cancelBtn: 'Batal',
    saveVerifyBtn: 'Simpan & Sahkan',
    invalidInputError: 'Masukkan kod masa HH:MM:SS,mmm yang sah dan tidak bertindih.',

    doneHeading: (n: number) => `Siap! ${n} fail .VTT sedia dimuat turun`,
    doneSubtitle: (cleanedTotal: number, keepOriginal: boolean) =>
      cleanedTotal > 0
        ? `${
            keepOriginal
              ? 'Semua nama fail asal telah dikekalkan'
              : 'Semua nama fail telah diselaraskan'
          } dan ${cleanedTotal} simbol pelik telah dibersihkan secara automatik.`
        : keepOriginal
        ? 'Semua fail mengekalkan nama asal dan telah ditukar ke format WebVTT.'
        : 'Semua nama fail telah diselaraskan dan ditukar ke format WebVTT.',
    downloadAllZip: 'Muat Turun Semua (.ZIP)',
    convertNewBatch: 'Tukar Kumpulan Baru',
    convertedFilesHeader: (n: number) => `Senarai Fail Ditukar (${n})`,
    validVttBadge: 'Format .VTT Sah',
    downloadingToast: (filename: string) => `Memuat turun ${filename}...`,
    preparingNewBatchToast: 'Menyediakan ruang muat naik kumpulan baru...',
    zipFilename: (prefix: string, n: number) => `${prefix}_VTT_${n}Fail.zip`,
  },
} as const;

export function getCopy(lang: Language) {
  return translations[lang];
}

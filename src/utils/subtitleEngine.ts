import type {
  FileHealthStatus,
  SubtitleCue,
  SubtitleFileItem,
  SubtitleIssue,
} from '../types/subtitle';

const TIMECODE_REGEX = /^(\d{1,2}):(\d{2}):(\d{2})[,.](\d{3})$/;

export function parseTimecodeToMs(raw: string): number | null {
  const trimmed = raw.trim();
  const match = TIMECODE_REGEX.exec(trimmed);
  if (!match) return null;

  const hours = Number.parseInt(match[1], 10);
  const minutes = Number.parseInt(match[2], 10);
  const seconds = Number.parseInt(match[3], 10);
  const millis = Number.parseInt(match[4], 10);

  if (minutes > 59 || seconds > 59) return null;
  return ((hours * 3600) + (minutes * 60) + seconds) * 1000 + millis;
}

export function msToSrtTimecode(ms: number): string {
  const safeMs = Math.max(0, Math.round(ms));
  const hours = Math.floor(safeMs / 3600000);
  const minutes = Math.floor((safeMs % 3600000) / 60000);
  const seconds = Math.floor((safeMs % 60000) / 1000);
  const millis = safeMs % 1000;

  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')},${String(millis).padStart(3, '0')}`;
}

export function normalizeSrtTimecode(raw: string): string {
  const ms = parseTimecodeToMs(raw);
  if (ms === null) return raw.trim();
  return msToSrtTimecode(ms);
}

export function srtTimecodeToVtt(raw: string): string {
  return normalizeSrtTimecode(raw).replace(',', '.');
}

function cleanTextContent(input: string): {
  cleaned: string;
  bomRemoved: boolean;
  cleanedCount: number;
} {
  let cleanedCount = 0;
  let bomRemoved = false;
  let text = input;

  if (text.startsWith('\uFEFF')) {
    bomRemoved = true;
    cleanedCount += 1;
    text = text.slice(1);
  }

  // Normalize CRLF/CR to LF
  text = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

  // Remove replacement chars, zero-width chars, directional marks, and stray ASCII control chars
  const strangePattern = /[\uFFFD\u200B-\u200F\u202A-\u202E\uFEFF\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g;
  const matches = text.match(strangePattern);
  if (matches) {
    cleanedCount += matches.length;
    text = text.replace(strangePattern, '');
  }

  // Normalize non-breaking spaces
  const nbspMatches = text.match(/\u00A0/g);
  if (nbspMatches) {
    cleanedCount += nbspMatches.length;
    text = text.replace(/\u00A0/g, ' ');
  }

  return { cleaned: text, bomRemoved, cleanedCount };
}

export function parseSrtCues(rawContent: string): {
  cues: SubtitleCue[];
  bomRemoved: boolean;
  cleanedSymbolsCount: number;
} {
  const { cleaned, bomRemoved, cleanedCount } = cleanTextContent(rawContent);
  const blocks = cleaned.trim().split(/\n{2,}/);
  const cues: SubtitleCue[] = [];

  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i].trim();
    if (!block) continue;

    const lines = block.split('\n').map((l) => l.trimEnd());
    if (lines.length === 0) continue;

    let timecodeLineIdx = 0;
    let cueNumber = i + 1;

    if (/^\d+$/.test(lines[0].trim()) && lines.length > 1 && lines[1].includes('-->')) {
      cueNumber = Number.parseInt(lines[0].trim(), 10);
      timecodeLineIdx = 1;
    } else if (!lines[0].includes('-->')) {
      const foundIdx = lines.findIndex((l) => l.includes('-->'));
      if (foundIdx === -1) continue;
      timecodeLineIdx = foundIdx;
    }

    const timecodeLine = lines[timecodeLineIdx];
    const parts = timecodeLine.split('-->');
    if (parts.length !== 2) continue;

    const startRaw = normalizeSrtTimecode(parts[0]);
    const endRaw = normalizeSrtTimecode(parts[1]);
    const startMs = parseTimecodeToMs(startRaw);
    const endMs = parseTimecodeToMs(endRaw);
    const text = lines.slice(timecodeLineIdx + 1).join('\n').trim();

    cues.push({
      index: cues.length,
      lineNumber: cueNumber,
      startRaw,
      endRaw,
      startMs,
      endMs,
      text,
    });
  }

  return {
    cues,
    bomRemoved,
    cleanedSymbolsCount: cleanedCount,
  };
}

export function detectCueIssues(cues: SubtitleCue[]): SubtitleIssue[] {
  const issues: SubtitleIssue[] = [];

  for (let i = 0; i < cues.length; i++) {
    const cue = cues[i];
    const prev = i > 0 ? cues[i - 1] : null;

    if (cue.startMs === null || cue.endMs === null) {
      const fallbackStart = prev && prev.endMs !== null ? prev.endMs + 50 : 0;
      const fallbackEnd = fallbackStart + 2000;
      issues.push({
        id: `issue-${cue.index}`,
        cueIndex: cue.index,
        lineNumber: cue.lineNumber,
        prevCueIndex: prev ? prev.index : null,
        prevLineNumber: prev ? prev.lineNumber : null,
        prevStartRaw: prev ? prev.startRaw : null,
        prevEndRaw: prev ? prev.endRaw : null,
        prevText: prev ? prev.text : null,
        startRaw: cue.startRaw,
        endRaw: cue.endRaw,
        text: cue.text,
        type: 'malformed',
        suggestedStartRaw: cue.startMs === null ? msToSrtTimecode(fallbackStart) : cue.startRaw,
        suggestedEndRaw: cue.endMs === null ? msToSrtTimecode(fallbackEnd) : cue.endRaw,
      });
      continue;
    }

    if (prev && prev.endMs !== null && cue.startMs < prev.endMs) {
      const suggestedStartMs = prev.endMs + 50;
      const suggestedEndMs = cue.endMs <= suggestedStartMs ? suggestedStartMs + 2000 : cue.endMs;
      issues.push({
        id: `issue-${cue.index}`,
        cueIndex: cue.index,
        lineNumber: cue.lineNumber,
        prevCueIndex: prev.index,
        prevLineNumber: prev.lineNumber,
        prevStartRaw: prev.startRaw,
        prevEndRaw: prev.endRaw,
        prevText: prev.text,
        startRaw: cue.startRaw,
        endRaw: cue.endRaw,
        text: cue.text,
        type: 'overlap',
        suggestedStartRaw: msToSrtTimecode(suggestedStartMs),
        suggestedEndRaw: msToSrtTimecode(suggestedEndMs),
      });
      continue;
    }

    if (cue.endMs <= cue.startMs) {
      issues.push({
        id: `issue-${cue.index}`,
        cueIndex: cue.index,
        lineNumber: cue.lineNumber,
        prevCueIndex: prev ? prev.index : null,
        prevLineNumber: prev ? prev.lineNumber : null,
        prevStartRaw: prev ? prev.startRaw : null,
        prevEndRaw: prev ? prev.endRaw : null,
        prevText: prev ? prev.text : null,
        startRaw: cue.startRaw,
        endRaw: cue.endRaw,
        text: cue.text,
        type: 'invalid-range',
        suggestedStartRaw: cue.startRaw,
        suggestedEndRaw: msToSrtTimecode(cue.startMs + 2000),
      });
    }
  }

  return issues;
}

export function cuesToVtt(cues: SubtitleCue[]): string {
  const header = 'WEBVTT\n\n';
  if (cues.length === 0) return header;

  const body = cues
    .map((cue, idx) => {
      const start = srtTimecodeToVtt(cue.startRaw);
      const end = srtTimecodeToVtt(cue.endRaw);
      return `${idx + 1}\n${start} --> ${end}\n${cue.text}`;
    })
    .join('\n\n');

  return `${header}${body}\n`;
}

export function getByteSize(content: string): number {
  return new TextEncoder().encode(content).length;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  return kb >= 10 ? `${Math.round(kb)} KB` : `${kb.toFixed(1)} KB`;
}

export function buildSubtitleFileItem(
  id: string,
  originalName: string,
  rawContent: string,
  sizeBytes?: number
): SubtitleFileItem {
  const { cues, bomRemoved, cleanedSymbolsCount } = parseSrtCues(rawContent);
  const issues = detectCueIssues(cues);
  const vttContent = cuesToVtt(cues);
  const vttSizeBytes = getByteSize(vttContent);

  let status: FileHealthStatus = 'clean';
  if (issues.length > 0) {
    status = 'error';
  } else if (cleanedSymbolsCount > 0) {
    status = 'auto-cleaned';
  }

  return {
    id,
    originalName,
    rawContent,
    sizeBytes: sizeBytes ?? getByteSize(rawContent),
    cues,
    cleanedSymbolsCount,
    bomRemoved,
    issues,
    status,
    vttContent,
    vttSizeBytes,
  };
}

export function updateCueTimecodes(
  file: SubtitleFileItem,
  cueIndex: number,
  newStartRaw: string,
  newEndRaw: string
): SubtitleFileItem {
  const normalizedStart = normalizeSrtTimecode(newStartRaw);
  const normalizedEnd = normalizeSrtTimecode(newEndRaw);

  const updatedCues = file.cues.map((cue) => {
    if (cue.index !== cueIndex) return cue;
    return {
      ...cue,
      startRaw: normalizedStart,
      endRaw: normalizedEnd,
      startMs: parseTimecodeToMs(normalizedStart),
      endMs: parseTimecodeToMs(normalizedEnd),
    };
  });

  const remainingIssues = detectCueIssues(updatedCues);
  const vttContent = cuesToVtt(updatedCues);
  const vttSizeBytes = getByteSize(vttContent);

  let status: FileHealthStatus = file.status;
  if (remainingIssues.length > 0) {
    status = 'error';
  } else if (file.status === 'error' || file.status === 'fixed') {
    status = 'fixed';
  } else if (file.cleanedSymbolsCount > 0) {
    status = 'auto-cleaned';
  } else {
    status = 'clean';
  }

  return {
    ...file,
    cues: updatedCues,
    issues: remainingIssues,
    status,
    vttContent,
    vttSizeBytes,
  };
}

export function originalNameToVtt(originalName: string): string {
  if (/\.srt$/i.test(originalName)) {
    return originalName.replace(/\.srt$/i, '.vtt');
  }
  return `${originalName}.vtt`;
}

export function computeNewFilename(
  prefix: string,
  startNumberRaw: string,
  index: number
): string {
  const cleanPrefix = prefix.trim() || 'SubBatch_EP';
  const rawStart = startNumberRaw.trim();
  const padLength = Math.max(2, rawStart.length);
  const parsed = Number.parseInt(rawStart, 10);
  const baseNum = Number.isNaN(parsed) ? 1 : Math.max(0, parsed);
  const numStr = String(baseNum + index).padStart(padLength, '0');
  return `${cleanPrefix}${numStr}.vtt`;
}

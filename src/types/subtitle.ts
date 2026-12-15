export type Language = 'bm' | 'en';

export type WorkflowStep = 'upload' | 'review' | 'done';

export type FileHealthStatus = 'clean' | 'auto-cleaned' | 'error' | 'fixed';

export interface SubtitleCue {
  index: number;
  lineNumber: number;
  startRaw: string;
  endRaw: string;
  startMs: number | null;
  endMs: number | null;
  text: string;
}

export type CueIssueType = 'overlap' | 'invalid-range' | 'malformed';

export interface SubtitleIssue {
  id: string;
  cueIndex: number;
  lineNumber: number;
  prevCueIndex: number | null;
  prevLineNumber: number | null;
  prevStartRaw: string | null;
  prevEndRaw: string | null;
  prevText: string | null;
  startRaw: string;
  endRaw: string;
  text: string;
  type: CueIssueType;
  suggestedStartRaw: string;
  suggestedEndRaw: string;
}

export interface SubtitleFileItem {
  id: string;
  originalName: string;
  rawContent: string;
  sizeBytes: number;
  cues: SubtitleCue[];
  cleanedSymbolsCount: number;
  bomRemoved: boolean;
  issues: SubtitleIssue[];
  status: FileHealthStatus;
  vttContent: string;
  vttSizeBytes: number;
}

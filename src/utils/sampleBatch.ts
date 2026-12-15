import type { Language, SubtitleFileItem } from '../types/subtitle';
import { buildSubtitleFileItem, msToSrtTimecode } from './subtitleEngine';

function generateCleanSrtContent(episodeNum: number, lang: Language): string {
  const linesEn = [
    `"We need to leave before midnight, Aria."`,
    `"Wait — did you hear footsteps outside the gate?"`,
    `"Stay behind me. Do not open that door."`,
    `"The truth about the inheritance was never in that vault."`,
    `"Tomorrow morning, everyone in Kuala Lumpur will know."`,
  ];
  const linesBm = [
    `"Kita mesti pergi sebelum tengah malam, Aria."`,
    `"Tunggu — awak dengar bunyi tapak kaki di luar pagar?"`,
    `"Duduk di belakang saya. Jangan buka pintu itu."`,
    `"Kebenaran tentang harta pusaka itu tidak pernah ada di situ."`,
    `"Esok pagi, semua orang di Kuala Lumpur akan tahu."`,
  ];

  const pool = lang === 'bm' ? linesBm : linesEn;
  const cues: string[] = [];
  let cursorMs = 12000 + episodeNum * 1500;

  for (let i = 1; i <= 45; i++) {
    const start = msToSrtTimecode(cursorMs);
    const end = msToSrtTimecode(cursorMs + 2800);
    const dialogue = pool[(i + episodeNum) % pool.length];
    cues.push(`${i}\n${start} --> ${end}\n${dialogue}`);
    cursorMs += 3600;
  }

  return cues.join('\n\n') + '\n';
}

function generateAutoCleanedSrtContent(episodeNum: number, lang: Language, withBom: boolean): string {
  const base = generateCleanSrtContent(episodeNum, lang);
  // Inject strange invisible characters (\u200B, \uFFFD) and optional UTF-8 BOM that our cleaner detects & repairs
  const prefix = withBom ? '\uFEFF' : '';
  const injected = base
    .replace('\n\n2\n', '\n\n2\n')
    .replace('Aria', 'Aria\u200B')
    .replace('tengah malam', 'tengah\u200B malam')
    .replace('midnight', 'mid\uFFFDnight')
    .replace('Kuala Lumpur', 'Kuala\uFFFD Lumpur');
  return `${prefix}${injected}`;
}

function generateOverlapErrorSrtContent(lang: Language): string {
  const cues: string[] = [];
  let cursorMs = 5000;

  for (let i = 1; i <= 45; i++) {
    if (i === 42) {
      const text42 =
        lang === 'bm'
          ? `"Awak tak sepatutnya datang ke sini malam ni."`
          : `"You shouldn't have come here tonight."`;
      cues.push(`42\n00:05:12,400 --> 00:05:15,200\n${text42}`);
      continue;
    }

    if (i === 43) {
      const text43 =
        lang === 'bm'
          ? `"Saya cuma nak jelaskan perkara sebenar."`
          : `"I just want to explain the truth."`;
      cues.push(`43\n00:05:14,800 --> 00:05:17,000\n${text43}`);
      cursorMs = 318000;
      continue;
    }

    const start = msToSrtTimecode(cursorMs);
    const end = msToSrtTimecode(cursorMs + 2600);
    const filler =
      lang === 'bm'
        ? `[Episod 3 · Dialog ${i}] Jangan beritahu sesiapa lagi.`
        : `[Episode 3 · Dialogue ${i}] Don't tell anyone else yet.`;
    cues.push(`${i}\n${start} --> ${end}\n${filler}`);
    cursorMs += 4000;
  }

  return cues.join('\n\n') + '\n';
}

export function createSampleDramaBatch(lang: Language): SubtitleFileItem[] {
  const files: SubtitleFileItem[] = [];

  for (let ep = 1; ep <= 15; ep++) {
    const filename = `ep${ep}_final.srt`;
    let content: string;

    if (ep === 2) {
      // 3 strange symbols/BOM auto-cleaned
      content = generateAutoCleanedSrtContent(ep, lang, true);
    } else if (ep === 7) {
      // Another auto-cleaned file so summary shows 2 Auto-Cleaned
      content = generateAutoCleanedSrtContent(ep, lang, false);
    } else if (ep === 3) {
      // Overlapping timecode on Line 43 matching Screen 3 design
      content = generateOverlapErrorSrtContent(lang);
    } else {
      content = generateCleanSrtContent(ep, lang);
    }

    // Generate realistic file size around 22-45 KB in display or actual byte size
    files.push(buildSubtitleFileItem(`sample-ep-${ep}`, filename, content));
  }

  return files;
}

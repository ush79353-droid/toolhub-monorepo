import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  beatDurationMs,
  beatDurationSeconds,
  barDurationSeconds,
  bpmFromBeatCount,
  classifyTempo,
  formatMs,
  formatSeconds,
  noteDurationSeconds,
  trimNum,
  TEMPO_REFERENCE_BPMS,
} from './calculation';

export const BPM_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'bpm-what', label: 'What does BPM mean in music?' },
  { id: 'bpm-how', label: 'How to use the BPM calculator?' },
  { id: 'bpm-ms', label: 'BPM to ms calculator' },
  { id: 'bpm-notes', label: 'Note duration in the BPM calculator' },
  { id: 'bpm-time-sig', label: 'How do time signatures work?' },
  { id: 'bpm-tempo-table', label: 'Tempo reference table' },
  { id: 'bpm-faq', label: 'FAQs' },
];

export const BPM_FAQS: readonly FAQItem[] = [
  {
    question: 'What does BPM measure in music?',
    answer:
      'BPM means beats per minute—the tempo, or how many selected beat units occur in one minute. Higher BPM is a faster pulse; lower BPM is slower.',
  },
  {
    question: 'How do I calculate BPM?',
    answer:
      'Tap along with the beat and average the intervals, or count beats over a known time: BPM = (beats ÷ seconds) × 60. Example: 30 beats in 15 seconds → 120 BPM.',
  },
  {
    question: 'How many beats are there in 120 BPM?',
    answer:
      'At 120 BPM there are 120 beats in one minute (two beats every second) for whatever beat unit you selected.',
  },
  {
    question: 'How long is one beat at 120 BPM?',
    answer: `One beat lasts ${formatMs(beatDurationMs(120))} (${formatSeconds(beatDurationSeconds(120))}). With a quarter-note beat unit, that is one quarter note.`,
  },
  {
    question: 'How do I convert BPM to milliseconds?',
    answer:
      'Beat duration (ms) = 60,000 ÷ BPM. At 120 BPM: 60,000 ÷ 120 = 500 ms per beat.',
  },
  {
    question: 'What is the difference between BPM and time signature?',
    answer:
      'BPM is tempo (how fast the beats go). Time signature is meter (how beats group into bars, such as 4/4 or 6/8). You need both to find bar length.',
  },
  {
    question: 'What is a good BPM for a song?',
    answer:
      'It depends on genre and intent—ballads often sit lower, dance tracks higher. Use tempo words as rough guides, not rules.',
  },
  {
    question: 'How do I match two songs with different BPMs?',
    answer:
      'DJs and producers align or pitch/time-stretch tracks so their beat grids share a common pulse (or a simple ratio). Matching bar starts helps synchronization.',
  },
  {
    question: 'What is a tap tempo calculator?',
    answer:
      'A tool that records successive tap times, averages the intervals, and converts that average into BPM—no microphone required.',
  },
  {
    question: 'What is the duration of a whole note at 120 BPM?',
    answer: `With quarter-note BPM, a whole note lasts ${formatSeconds(noteDurationSeconds(120, 'whole', 'quarter'))} (${formatMs(noteDurationSeconds(120, 'whole', 'quarter') * 1000)}).`,
  },
];

export function tempoReferenceRows() {
  return TEMPO_REFERENCE_BPMS.map((bpm) => {
    const ms = beatDurationMs(bpm);
    const sec = beatDurationSeconds(bpm);
    return {
      bpm,
      msLabel: formatMs(ms),
      secLabel: formatSeconds(sec),
      tempo: classifyTempo(bpm),
    };
  });
}

export const MANUAL_COUNT_EXAMPLE = {
  beats: 30,
  seconds: 15,
  bpm: bpmFromBeatCount(30, 15),
};

export const BAR_EXAMPLES_120_QUARTER = [
  {
    sig: '4/4' as const,
    seconds: barDurationSeconds(120, '4/4', 'quarter'),
  },
  {
    sig: '3/4' as const,
    seconds: barDurationSeconds(120, '3/4', 'quarter'),
  },
  {
    sig: '6/8' as const,
    seconds: barDurationSeconds(120, '6/8', 'quarter'),
  },
];

export function noteExampleTable(bpm: number) {
  const ids = [
    'whole',
    'half',
    'quarter',
    'eighth',
    'sixteenth',
    'thirty-second',
  ] as const;
  return ids.map((id) => {
    const sec = noteDurationSeconds(bpm, id, 'quarter');
    return {
      id,
      seconds: sec,
      ms: sec * 1000,
      secLabel: formatSeconds(sec),
      msLabel: formatMs(sec * 1000),
      bpmLabel: trimNum(bpm, 2),
    };
  });
}

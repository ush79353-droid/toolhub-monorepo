import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  calculateMusicDuration,
  formatDurationParts,
  quarterEquivalentsPerMeasure,
} from './calculation';
import { TEMPO_PRESETS } from './types';

export const MD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'md-how', label: 'How to use the music duration calculator' },
  { id: 'md-duration', label: 'What is duration in music?' },
  { id: 'md-tempo', label: 'What is tempo in music?' },
  { id: 'md-markings', label: 'Tempo markings in music' },
  { id: 'md-formula', label: 'How to calculate music duration' },
  { id: 'md-meters', label: 'Time signatures in music' },
  { id: 'md-examples', label: 'Worked duration examples' },
  { id: 'md-uses', label: 'Practical uses of music duration calculation' },
  { id: 'md-faq', label: 'FAQs' },
];

export const TEMPO_TABLE = TEMPO_PRESETS.filter((p) => p.id !== 'manual').map(
  (p) => ({
    marking: p.label,
    meaning: p.meaning,
    bpmRange: p.bpmRange,
    representative: p.bpm,
  }),
);

const ex1 = calculateMusicDuration({
  bpm: 120,
  measures: 100,
  numerator: 4,
  denominator: 4,
  timeSignatureLabel: '4/4',
  beatUnit: 'quarter',
});
const ex2 = calculateMusicDuration({
  bpm: 90,
  measures: 60,
  numerator: 3,
  denominator: 4,
  timeSignatureLabel: '3/4',
  beatUnit: 'quarter',
});
const ex3 = calculateMusicDuration({
  bpm: 60,
  measures: 30,
  numerator: 2,
  denominator: 4,
  timeSignatureLabel: '2/4',
  beatUnit: 'quarter',
});
const ex4 = calculateMusicDuration({
  bpm: 120,
  measures: 40,
  numerator: 6,
  denominator: 8,
  timeSignatureLabel: '6/8',
  beatUnit: 'dotted-quarter',
});

export const EXAMPLES = {
  ex1,
  ex2,
  ex3,
  ex4,
  q44: quarterEquivalentsPerMeasure(4, 4),
  q68: quarterEquivalentsPerMeasure(6, 8),
} as const;

export const MD_FAQS: readonly FAQItem[] = [
  {
    question: 'How do you calculate music duration?',
    answer:
      'Multiply measures by beats per measure (in the tempo’s beat unit), then multiply by 60/BPM. Equivalently, D = M × Q × 60 / T when T is quarter-note BPM and Q = N×4/D.',
  },
  {
    question: 'What is the formula for music duration?',
    answer:
      'D = M × B × 60 / T, where D is seconds, M is measures, B is beats per measure in the counted unit, and T is BPM for that unit.',
  },
  {
    question: 'What does BPM mean in music?',
    answer:
      'Beats per minute — how many times the chosen beat unit (often a quarter note, or a dotted quarter in compound meter) occurs in one minute.',
  },
  {
    question: 'How many seconds are in one musical beat?',
    answer:
      'One beat lasts 60/BPM seconds. At 120 BPM a beat is 0.5 s; at 60 BPM a beat is 1 s.',
  },
  {
    question: 'How does tempo affect song duration?',
    answer:
      'Higher BPM shortens every beat and therefore the whole piece if measure count stays fixed. Doubling tempo halves duration.',
  },
  {
    question: 'How many measures are in a song?',
    answer:
      'It varies by style and arrangement. Count written bars including repeats as performed, or estimate from a score’s rehearsal marks.',
  },
  {
    question: 'How do you calculate duration in 4/4 time?',
    answer: `With quarter-note BPM, Q = 4. For 100 measures at 120 BPM: D = 100 × 4 × 60 / 120 = ${ex1.totalSeconds} s (${ex1.parts.phrase}).`,
  },
  {
    question: 'How do you calculate duration in 3/4 time?',
    answer: `With quarter-note BPM, Q = 3. For 60 measures at 90 BPM: D = 60 × 3 × 60 / 90 = ${ex2.totalSeconds} s (${ex2.parts.phrase}).`,
  },
  {
    question: 'How do you calculate duration in 6/8 time?',
    answer: `Often counted in two dotted-quarter beats. At 120 dotted-quarter BPM, 40 measures → D = 40 × 2 × 60 / 120 = ${ex4.totalSeconds} s.`,
  },
  {
    question: 'What is the difference between tempo and rhythm?',
    answer:
      'Tempo is the speed of the beat. Rhythm is the pattern of durations and accents relative to that beat.',
  },
  {
    question: 'What are tempo markings?',
    answer:
      'Italian (and other) words such as Adagio or Allegro that suggest approximate BPM ranges. They are historical conventions, not fixed laws.',
  },
  {
    question: 'What is the average BPM of a song?',
    answer:
      'Popular songs often fall near 100–130 BPM, but averages differ by genre. Classical repertoire spans Grave to Prestissimo.',
  },
  {
    question: 'Can the same song have different durations?',
    answer:
      'Yes — different tempos, cuts, repeats, fades, or rubato change running time even when the written measure count is similar.',
  },
  {
    question: 'How do you calculate duration with different note values?',
    answer:
      'Choose the beat unit that BPM counts. Eighth-note BPM makes each beat half as long as the same number in quarter-note BPM, so measure length and total duration change accordingly.',
  },
  {
    question: 'What is the relationship between time signature and song duration?',
    answer:
      'The signature sets how much musical time fits in one measure (Q = N×4/D). More quarter-note content per measure lengthens each bar at a fixed quarter-note tempo.',
  },
];

export { formatDurationParts };

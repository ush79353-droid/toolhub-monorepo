import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { distanceFromNut, formatLength } from './calculation';

export const FRET_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'fret-what', label: 'What are frets?' },
  { id: 'fret-concepts', label: 'Concepts we need' },
  { id: 'fret-derive', label: 'Deriving the fret placement formula' },
  { id: 'fret-examples', label: 'Worked examples' },
  { id: 'fret-faq', label: 'FAQs' },
];

const L = 25.5;
const d1 = distanceFromNut(L, 1);
const d12 = distanceFromNut(L, 12);
const d24 = distanceFromNut(L, 24);

export const FRET_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the formula for calculating fret positions?',
    answer: `Dn = L · (1 − 2^(−n/12)), where Dn is distance from the nut to fret n, L is scale length, and n is the fret number.`,
  },
  {
    question: 'How do you calculate fret distance from the nut?',
    answer:
      'Apply equal temperament to the scale length: each fret leaves a remaining vibrating length of L / 2^(n/12), so distance from the nut is L minus that remaining length.',
  },
  {
    question: 'What is the standard guitar scale length?',
    answer:
      'There is no single standard. Fender-style instruments often use 25.5″; many Gibson-style guitars use ~24.75″. Short-scale and baritone designs vary further—always measure or use the maker’s spec.',
  },
  {
    question: 'What is the distance between two consecutive frets?',
    answer:
      'Subtract consecutive nut distances: Sn = Dn − D(n−1). For the first fret, S1 = D1 (nut to 1st fret).',
  },
  {
    question: 'Why are guitar frets spaced progressively closer together?',
    answer:
      'Pitch rises exponentially with shorter vibrating length. Equal semitone steps require multiplying remaining length by 2^(−1/12) each fret, so physical spacings shrink toward the bridge.',
  },
  {
    question: 'Where is the twelfth fret located?',
    answer: `At half the theoretical scale length. For 25.5″, D12 = ${formatLength(d12, 'in')} because 2^(−12/12) = 1/2.`,
  },
  {
    question: 'Can I calculate fret positions in millimeters?',
    answer:
      'Yes. Switch the unit selector to millimeters or centimeters; the calculator converts while keeping the same physical scale length.',
  },
  {
    question: 'How many frets does a guitar have?',
    answer:
      'Common electric necks use 21, 22, or 24 frets; acoustics often have fewer. This calculator defaults to 24 theoretical positions.',
  },
  {
    question: 'Does scale length affect fret spacing?',
    answer:
      'Yes. Longer scales stretch every spacing proportionally while preserving equal-tempered pitch ratios. Short scales pack frets closer in absolute distance.',
  },
  {
    question: 'Can this calculator be used for bass guitars?',
    answer:
      'Yes for equal-tempered fretted basses—enter the bass scale length (often 34″ or 30″ short scale). The same formula applies.',
  },
];

export const WORKED = {
  scale: L,
  d1,
  d2: distanceFromNut(L, 2),
  d5: distanceFromNut(L, 5),
  d12,
  d24,
  d1Label: formatLength(d1, 'in'),
  d12Label: formatLength(d12, 'in'),
  d24Label: formatLength(d24, 'in'),
} as const;

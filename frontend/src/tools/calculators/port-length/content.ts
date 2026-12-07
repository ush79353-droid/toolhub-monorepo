import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  formatFixed,
  portLengthCm,
  tuningFromLengthCm,
} from './calculation';
import { DEFAULT_END_CORRECTION, PORT_LENGTH_CONSTANT } from './types';

export const PL_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'pl-how',
    label: 'How to use the subwoofer port length calculator',
  },
  { id: 'pl-formula', label: 'How to calculate subwoofer port length' },
  { id: 'pl-k', label: 'What is the end correction factor (K)?' },
  { id: 'pl-why', label: 'Why get a subwoofer in the first place?' },
  { id: 'pl-faq', label: 'FAQs' },
];

const exampleL = portLengthCm({
  portCount: 1,
  diameterCm: 10,
  volumeL: 50,
  tuningHz: 35,
  endCorrection: DEFAULT_END_CORRECTION,
});

export const EXAMPLES = {
  constant: PORT_LENGTH_CONSTANT,
  k: DEFAULT_END_CORRECTION,
  lengthCm: exampleL,
  lengthLabel: formatFixed(exampleL, 2),
  fbCheck: tuningFromLengthCm({
    portCount: 1,
    diameterCm: 10,
    volumeL: 50,
    lengthCm: exampleL,
    endCorrection: DEFAULT_END_CORRECTION,
  }),
};

export const PL_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I measure subwoofer port length correctly?',
    answer:
      'Measure along the air path from the internal box opening to the external opening. For a straight tube that is the physical tube length. For elbows or slots, follow the centerline of the air column. End correction (K·D) is already accounted for in the formula — do not add an extra flange allowance on top of K unless you change K.',
  },
  {
    question:
      'What port length is required to tune a 50 L subwoofer enclosure to 35 Hz using a single 10 cm port?',
    answer: `Enter N = 1, D = 10 cm, V = 50 L, Fb = 35 Hz, and K = ${DEFAULT_END_CORRECTION}. This calculator returns about ${formatFixed(exampleL, 2)} cm of physical port length for that combination.`,
  },
  {
    question: 'Does a longer port lower the frequency?',
    answer:
      'For fixed enclosure volume and port area, increasing effective port length lowers Fb. Increasing port area or shrinking volume raises Fb for the same length. Always re-check after changing diameter or port count.',
  },
];

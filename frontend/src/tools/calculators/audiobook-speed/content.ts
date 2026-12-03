import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ABS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'why-calculate',
    label: 'Why would I need to calculate the audiobook time?',
  },
  {
    id: 'practical-examples',
    label: 'Calculating audiobook time: practical examples',
  },
  {
    id: 'how-it-works',
    label: 'How does the audiobook speed calculator work?',
  },
  {
    id: 'how-to-use',
    label: 'How to use the audiobook speed calculator',
  },
];

export const ABS_FAQS: readonly FAQItem[] = [
  {
    question:
      'How much time do you save by listening to an audiobook at 1.5× speed?',
    answer:
      'At 1.5×, listening time is two-thirds of the original duration—about 33.33% saved. A 10-hour book takes 6 hours 40 minutes.',
  },
  {
    question: 'What is the formula for calculating audiobook listening time?',
    answer:
      'T = L ÷ S, where L is original length in hours and S is playback speed (×). Time saved = L − T.',
  },
  {
    question: 'How long does a 10-hour audiobook take at 2× speed?',
    answer: '5 hours, assuming uninterrupted playback.',
  },
  {
    question: 'How much faster is 1.25× playback speed?',
    answer:
      'Listening time becomes 80% of the original (save 20%). A 10-hour book takes 8 hours.',
  },
  {
    question: 'Can I listen to audiobooks slower than 1× speed?',
    answer:
      'Yes. Speeds below 1× increase listening duration; the calculator shows extra time instead of time saved.',
  },
  {
    question: 'How do I calculate the playback speed needed to finish an audiobook?',
    answer:
      'S = L ÷ T for available listening hours T. Example: 10 hours of audio in 5 hours of free time → S = 2×. This is a mathematical estimate only.',
  },
];

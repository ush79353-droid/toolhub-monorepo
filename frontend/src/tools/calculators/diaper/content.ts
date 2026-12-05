import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DIAPER_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'diaper-size-guide',
    label: 'What size of diaper does your baby need?',
  },
  {
    id: 'how-to-use',
    label: 'How to use our diaper calculator',
  },
  {
    id: 'daily-usage',
    label: 'How many diapers does my baby need daily?',
  },
  {
    id: 'bigger-diaper-signs',
    label: 'How to tell if your baby needs a bigger diaper',
  },
];

export const DIAPER_FAQS: readonly FAQItem[] = [
  {
    question: 'Do I need to change a newborn diaper at night?',
    answer:
      'It depends on wetness, stool, and skin condition. Many newborns need nighttime changes; follow your pediatrician’s guidance, especially in the early weeks.',
  },
  {
    question: 'Do I need to change a wet diaper right away?',
    answer:
      'Prolonged moisture and stool can irritate skin. Change soiled diapers promptly and clean gently; wet-only timing varies by baby and product absorbency.',
  },
  {
    question: 'How do I figure out how many boxes of diapers I need?',
    answer:
      'Estimate total diapers for the period, subtract inventory, then boxes = ceil(additional ÷ diapers per box). Partial boxes round up so you are not short.',
  },
  {
    question: 'How many boxes of diapers do I need for a newborn baby?',
    answer:
      'There is no universal pack count. Use age-band daily usage × days, subtract what you already have, then divide by pack size. Newborns often use 10–12 diapers/day.',
  },
];

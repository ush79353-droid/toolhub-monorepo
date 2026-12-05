import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BCAD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-means', label: 'What Do BC and AD Stand For?' },
  { id: 'timeline', label: 'BC and AD Timeline' },
  { id: 'how-to', label: 'How to Calculate the Difference' },
  { id: 'examples', label: 'Historical Year Examples' },
  { id: 'no-zero', label: 'Why Is There No Year Zero?' },
  { id: 'bce-ce', label: 'BC, BCE, AD, and CE' },
  { id: 'bcad-faq', label: 'Frequently Asked Questions' },
];

export const BCAD_FAQS: readonly FAQItem[] = [
  {
    question: 'What does BC stand for?',
    answer: 'Before Christ—years before 1 AD in the traditional Christian calendar.',
  },
  {
    question: 'What does AD stand for?',
    answer: 'Anno Domini (“in the year of the Lord”)—years from 1 AD onward.',
  },
  {
    question: 'What does BCE stand for?',
    answer: 'Before Common Era—the secular equivalent of BC with the same numbers.',
  },
  {
    question: 'What does CE stand for?',
    answer: 'Common Era—the secular equivalent of AD with the same numbers.',
  },
  {
    question: 'How many years are in a century?',
    answer: '100 years. This calculator reports centuries as total years ÷ 100.',
  },
  {
    question: 'How many years are in a millennium?',
    answer: '1,000 years. Millennia here equal total years ÷ 1,000.',
  },
  {
    question: 'Is there a year zero between BC and AD?',
    answer:
      'No. Traditional historical numbering goes 1 BC → 1 AD with no year 0.',
  },
  {
    question: 'How do you calculate years between BC and AD?',
    answer: 'Add the BC year and AD year, then subtract 1 for the missing year zero.',
  },
  {
    question: 'How long ago was 100 BC?',
    answer:
      'From a reference AD year Y: 100 + Y − 1 years. Using 2026 AD gives 2,125 years.',
  },
  {
    question: 'How many years ago was 206 BCE?',
    answer:
      'Same numbering as 206 BC. Versus 2026 AD: 206 + 2026 − 1 = 2,231 years.',
  },
  {
    question: 'How do I calculate years between BC and AD?',
    answer: 'Use BC + AD − 1, or enter both years in this calculator.',
  },
  {
    question: 'What year came after 1 BC?',
    answer: '1 AD (also written 1 CE).',
  },
  {
    question: 'What year came before 1 AD?',
    answer: '1 BC (also written 1 BCE).',
  },
  {
    question: 'How many years are between 1 BC and 1 AD?',
    answer: '1 year (1 + 1 − 1 = 1).',
  },
  {
    question: 'How many years are between 500 BC and 500 AD?',
    answer: '999 years (500 + 500 − 1).',
  },
  {
    question: 'How many years are between 1000 BC and 2026 AD?',
    answer: '3,025 years (1000 + 2026 − 1).',
  },
  {
    question: 'What is the difference between BC and BCE?',
    answer:
      'Naming only. Both label the same years before 1 AD/CE.',
  },
  {
    question: 'What is the difference between AD and CE?',
    answer:
      'Naming only. Both label the same years from 1 onward.',
  },
  {
    question: 'Why is there no year zero?',
    answer:
      'The system was created before the modern zero-based integer line; historians kept the 1 BC / 1 AD transition.',
  },
  {
    question: 'How do historians count BC years?',
    answer:
      'Backward from 1 BC: larger BC numbers are earlier (500 BC is before 100 BC).',
  },
  {
    question: 'How do historians count AD years?',
    answer: 'Forward from 1 AD: larger AD numbers are later.',
  },
  {
    question: 'How many years are in 20 centuries?',
    answer: '2,000 years.',
  },
  {
    question: 'How many years are in two millennia?',
    answer: '2,000 years.',
  },
  {
    question: 'Is 200 BC earlier than 100 BC?',
    answer: 'Yes—200 BC happened 100 years before 100 BC.',
  },
  {
    question: 'Is 100 AD later than 100 BC?',
    answer: 'Yes—by 199 years (100 + 100 − 1).',
  },
  {
    question: 'How do you convert BC to AD?',
    answer:
      'You do not rename a BC year as an AD year; you measure the span with BC + AD − 1 when both eras are given.',
  },
  {
    question: 'How do you convert AD to BC?',
    answer:
      'Likewise, spans use the same no-year-zero rule; this tool focuses on BC→AD differences.',
  },
  {
    question: 'What is 2026 AD in BC?',
    answer:
      '2026 AD is not a BC year. Asking “how long before 2026 AD was year X BC?” uses X + 2026 − 1.',
  },
  {
    question: 'How many years are between 44 BC and 2026 AD?',
    answer: '2,069 years (44 + 2026 − 1).',
  },
  {
    question: 'How many years ago was 500 BCE?',
    answer:
      'Depends on the reference AD year. Versus 2026 AD: 500 + 2026 − 1 = 2,525 years.',
  },
  {
    question: 'What is astronomical year numbering?',
    answer:
      'A system with year 0 equal to 1 BC, year −1 equal to 2 BC, and positive years matching AD. Useful internally; displays here stay historical.',
  },
  {
    question: 'Why do BC years count backward?',
    answer:
      'They measure distance before the AD epoch, so higher BC labels sit earlier on the timeline.',
  },
  {
    question: 'Are BCE and BC the same?',
    answer: 'Yes for year numbers; only the label differs.',
  },
  {
    question: 'Are CE and AD the same?',
    answer: 'Yes for year numbers; only the label differs.',
  },
];

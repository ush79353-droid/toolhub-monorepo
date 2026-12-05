import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TIKTOK_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'problem-tiktok',
    label: 'The problem with TikTok (and social media in general)',
  },
  {
    id: 'mindless-scrolling',
    label: 'Mindless scrolling and its pitfalls',
  },
  { id: 'how-to-use', label: 'How to use the calculator' },
  { id: 'learning-language', label: 'Learning a language' },
  { id: 'being-active', label: 'Being active, touching grass' },
  {
    id: 'fun-not-productive',
    label: "Fun doesn't need to be productive",
  },
  {
    id: 'life-balance',
    label: 'In the end, life is about balance',
  },
];

export const TIKTOK_FAQS: readonly FAQItem[] = [
  {
    question: 'Does this tool say TikTok is bad?',
    answer:
      'No. It estimates time and opportunity cost so you can decide what balance fits you. Short-form video can be entertaining, social, creative, or educational.',
  },
  {
    question: 'Will redirecting TikTok time make me fluent in a language?',
    answer:
      'Not automatically. Study hours are planning estimates. Fluency depends on prior knowledge, practice quality, immersion, and consistency.',
  },
  {
    question: 'Are calorie and “kg lost” figures accurate weight loss?',
    answer:
      'No. MET calories are approximate, and the ~7700 kcal/kg label is an energy-equivalent illustration—not a prediction of fat loss.',
  },
  {
    question: 'How is monthly TikTok time calculated?',
    answer:
      'From average daily minutes × 30.4375 (average Gregorian month). It is an average, not a specific calendar month.',
  },
];

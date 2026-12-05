import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const NANO_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'nano-what', label: 'What is NaNoWriMo?' },
  { id: 'nano-why', label: 'Why a NaNoWriMo calculator?' },
  { id: 'nano-how', label: 'How to use the NaNoWriMo calculator?' },
  { id: 'nano-behind', label: "I'm falling behind, help!" },
  { id: 'nano-after', label: 'NaNoWriMo is over. What now?' },
];

export const NANO_FAQS: readonly FAQItem[] = [
  {
    question: 'What daily word count do I need for 50,000 words in 30 days?',
    answer:
      '50,000 ÷ 30 ≈ 1,666.67 words per day. This calculator displays a rounded-up whole-word target of 1,667 while keeping underlying math precise.',
  },
  {
    question: 'How does “Today in…” affect elapsed days?',
    answer:
      'Start and end dates are inclusive writing days. The tracking date is the last day whose progress counts—elapsed includes that day, and days left are the remaining days after it.',
  },
  {
    question: 'Can progress exceed 100%?',
    answer:
      'Yes. If your word count exceeds the goal, progress can show above 100%, words remaining become 0, and status becomes Goal completed.',
  },
  {
    question: 'Is this an official NaNoWriMo tool?',
    answer:
      'No. It is an independent educational planner for personal writing goals and is not affiliated with any official challenge organization.',
  },
];

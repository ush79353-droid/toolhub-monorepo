import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { convertRawToScaled, compositeFromScaled } from './calculation';

export const ACT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'act-good', label: 'What is a good ACT score?' },
  { id: 'act-scored', label: 'How is the ACT scored?' },
  { id: 'act-how', label: 'How to use ACT score calculator' },
  { id: 'act-sat', label: 'Is the ACT harder than the SAT?' },
  { id: 'act-faq', label: 'FAQs' },
];

export const EXAMPLES = {
  english45: convertRawToScaled('english', 45),
  compositeDemo: compositeFromScaled(30, 28, 32, 30),
};

export const ACT_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the average ACT score?',
    answer:
      'National averages shift by graduating class and year. ACT has reported middle-50% style bands roughly in the high teens to mid-20s in recent summaries — check the latest ACT report for your class year rather than treating one number as fixed.',
  },
  {
    question: 'Is 37 a good ACT score?',
    answer:
      'No — the composite scale tops out at 36. A score of 37 is not a valid ACT composite.',
  },
  {
    question: 'How do I calculate my ACT score in Math?',
    answer:
      'Count correct Math answers (raw 0–60 on the classic form), convert with the Math raw→scaled table for your form, and read the 1–36 scaled Math score. Conversion varies by form.',
  },
  {
    question: "I got a raw score of 45 in English. What's my ACT score?",
    answer: `On this calculator’s illustrative classic table, English raw 45 maps to scaled ${EXAMPLES.english45}. Official forms can differ — treat it as an estimate unless you use your test’s concordance.`,
  },
  {
    question: 'What is the highest possible ACT score?',
    answer: 'The highest composite ACT score is 36.',
  },
  {
    question: 'How is the ACT composite score calculated?',
    answer:
      'Average the four scaled section scores (English, Math, Reading, Science) and round to the nearest whole number on the 1–36 scale: Composite = round((E+M+R+S)/4).',
  },
];

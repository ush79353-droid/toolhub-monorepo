import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ER_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is-er', label: 'What is engagement rate?' },
  { id: 'how-to-use', label: 'How to use the engagement rate calculator' },
  { id: 'how-to-calculate', label: 'How to calculate engagement rate' },
  { id: 'formulas', label: 'Engagement rate formulas' },
  { id: 'good-er', label: "What's a good engagement rate?" },
  { id: 'er-faq', label: 'FAQs' },
];

export const ER_FAQS: readonly FAQItem[] = [
  {
    question: 'How to calculate engagement rate?',
    answer:
      'Engagement Rate = (Total Engagements ÷ Relevant Audience Metric) × 100. The denominator may be reach, impressions, followers, or views depending on the method you choose.',
  },
  {
    question: 'What is a good engagement rate?',
    answer:
      'Benchmarks vary by platform, industry, audience size, and content format. Compare like-with-like methods (e.g. reach-based to reach-based) rather than mixing denominators.',
  },
  {
    question: 'What is engagement rate?',
    answer:
      'A percentage measuring audience interactions relative to a chosen distribution or audience metric such as reach, impressions, followers, or views.',
  },
  {
    question: 'Why is engagement rate important?',
    answer:
      'It helps evaluate how actively people interact with content relative to how widely it was seen or how large the audience is.',
  },
  {
    question: 'What is reach?',
    answer:
      'Reach is the number of unique accounts (or people) exposed to content, as defined by the platform’s analytics.',
  },
  {
    question: 'How to measure social media engagement?',
    answer:
      'Sum relevant interactions (likes, comments, shares, saves, and other platform-defined actions), then divide by the chosen denominator and multiply by 100.',
  },
  {
    question: 'How to measure engagement for videos?',
    answer:
      'Use interactions relative to video views (or another clearly defined metric such as reach). State which denominator you used so results stay comparable.',
  },
];

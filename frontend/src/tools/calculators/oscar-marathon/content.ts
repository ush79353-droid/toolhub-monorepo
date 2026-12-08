import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const OSCAR_MARATHON_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'oscar-what', label: 'What is an Oscar movie marathon?' },
  { id: 'oscar-plan', label: 'How to plan an Oscar movie marathon' },
  { id: 'oscar-how-long', label: 'How long does an Oscar marathon take?' },
  { id: 'oscar-calc', label: 'How to calculate total movie marathon time' },
  { id: 'oscar-organize', label: 'Best ways to organize an Oscar marathon' },
  { id: 'oscar-tips', label: 'Tips for a better movie marathon' },
  { id: 'oscar-faq', label: 'FAQs' },
];

export const OSCAR_MARATHON_FAQS: readonly FAQItem[] = [
  {
    question: 'How many movies can I watch in an Oscar marathon?',
    answer:
      'As many as you select from the curated winners catalog (or a preset count such as 3–20). Very long lists simply spread across more viewing days.',
  },
  {
    question: 'How do I calculate total movie runtime?',
    answer:
      'Sum each selected film’s theatrical runtime in minutes. This calculator does that automatically from the catalog.',
  },
  {
    question: 'Can I include breaks?',
    answer:
      'Yes. Optional between-movie breaks (n − 1 × duration) plus optional lunch/dinner meal breaks per viewing day.',
  },
  {
    question: 'Can I create a multi-day marathon?',
    answer:
      'Yes. Set daily viewing hours; the planner packs whole movies into days without splitting a film across days when possible.',
  },
  {
    question: 'Can I choose movies by Oscar category?',
    answer:
      'Yes — filter or focus on Best Picture, acting, directing, or screenplay winners, or build a personalized list.',
  },
  {
    question: 'Does the calculator include meal breaks?',
    answer:
      'Optional lunch (45 min), dinner (60 min), or both are added once per scheduled viewing day.',
  },
  {
    question: 'Can I share my marathon schedule?',
    answer:
      'Use the share / copy controls on the calculator panel to share a text summary of your plan.',
  },
];

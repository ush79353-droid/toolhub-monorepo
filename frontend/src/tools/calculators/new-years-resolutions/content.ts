import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RESOLUTIONS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'nyr-what', label: "What are New Year's resolutions?" },
  { id: 'nyr-ideas', label: "Popular New Year's resolution ideas" },
  { id: 'nyr-common', label: "The most common New Year's resolutions" },
  { id: 'nyr-stick', label: 'How to stick to your resolutions' },
  { id: 'nyr-calculator', label: "New Year's resolutions calculator" },
  { id: 'nyr-examples', label: 'Examples of using the calculator' },
  { id: 'nyr-achieve', label: 'How to achieve your goals' },
  { id: 'nyr-faq', label: 'FAQs' },
];

export const RESOLUTIONS_FAQS: readonly FAQItem[] = [
  {
    question: "What are the most popular New Year's resolutions?",
    answer:
      'People often choose health and fitness, money habits, learning, career steps, and relationship or lifestyle changes. Popularity varies by survey and year—treat “most popular” lists as descriptive, not destiny.',
  },
  {
    question: "How do I calculate my New Year's resolution goals?",
    answer:
      'Pick a measurable start and target, set a completion date, then divide the remaining amount by days, weeks, or average months in that span. This calculator does that pacing for you.',
  },
  {
    question: "How can I stick to my New Year's resolutions?",
    answer:
      'Use SMART goals, keep the number of resolutions small, schedule effort, track progress, expect setbacks, and adjust dates or targets when life changes.',
  },
  {
    question: "How many New Year's resolutions should I make?",
    answer:
      'Fewer is usually better. One to three meaningful, measurable goals beats a long wish list that dilutes attention.',
  },
  {
    question: "Why do New Year's resolutions fail?",
    answer:
      'Common reasons include vague aims, unrealistic pace, no schedule, no tracking, and trying to overhaul everything at once. Planning and smaller milestones reduce those risks.',
  },
  {
    question: "When should I start my New Year's resolutions?",
    answer:
      'Any day works. January 1 is symbolic; the math of goal pacing cares about your start and completion dates, not the holiday.',
  },
  {
    question: 'How do I track my resolution progress?',
    answer:
      'Update your current value against the start→target path, review weekly, and compare planned schedule rows with what you actually completed.',
  },
  {
    question: 'What is a SMART goal?',
    answer:
      'Specific, Measurable, Achievable, Relevant, and Time-bound. Example: “Save $3,600 by Dec 31” is clearer than “save more.”',
  },
  {
    question: 'How do I make my resolutions realistic?',
    answer:
      'Check available time, money, and energy. If the implied daily target feels impossible, extend the deadline or shrink the goal difference.',
  },
  {
    question: "Can I change my New Year's resolutions during the year?",
    answer:
      'Yes. Revising targets and dates is normal planning—not failure. Update the calculator inputs and rebuild the schedule.',
  },
];

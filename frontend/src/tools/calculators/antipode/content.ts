import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ap-what', label: 'What is an antipode?' },
  { id: 'ap-how-calc', label: 'How to calculate the antipode of any point' },
  { id: 'ap-facts', label: 'Some facts about antipodes' },
  { id: 'ap-how-tool', label: 'How does our antipode calculator work?' },
  { id: 'ap-faq', label: 'FAQs' },
];

export const AP_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the antipode of a point?',
    answer:
      'The antipode is the point directly opposite a given location on a spherical body such as Earth—through the center of the sphere to the far side of the surface.',
  },
  {
    question: "What is America's antipode?",
    answer:
      'Most locations in the United States have antipodes in the Indian Ocean or other distant ocean regions. The exact antipode depends on the specific latitude and longitude—no single coordinate represents all of America.',
  },
  {
    question: 'How do I find my antipode?',
    answer:
      'Obtain your latitude and longitude, reverse the latitude sign, add or subtract 180° from longitude, then normalize longitude into the standard range. This calculator performs those steps automatically.',
  },
  {
    question: 'Can two places have the same antipode?',
    answer:
      'Each unique coordinate pair has one antipodal pair. Distinct places have distinct antipodes, except that ±180° longitude describe the same meridian.',
  },
  {
    question: 'Is an antipode always in the ocean?',
    answer:
      'No. Many land points have oceanic antipodes because oceans cover most of Earth, but some antipodes fall on land. It depends on the starting location.',
  },
  {
    question: 'How do you calculate antipodal coordinates?',
    answer:
      'Antipode latitude = −latitude. Antipode longitude = longitude − 180° when longitude ≥ 0, or longitude + 180° when longitude < 0.',
  },
  {
    question:
      'What is the opposite point of 0° latitude and 0° longitude?',
    answer:
      'The antipode of (0°, 0°) is (0°, −180°)—the equator on the antimeridian (same meridian as 180°).',
  },
];

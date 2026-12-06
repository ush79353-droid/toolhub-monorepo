import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HEIGHT_PERCENTILE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Height Percentile Calculator' },
  { id: 'who-lms', label: 'WHO LMS' },
  { id: 'length-vs-height', label: 'Length vs. Height' },
  { id: 'how-to-use', label: 'How to Use' },
  { id: 'height-percentile-faq', label: 'Frequently Asked Questions' },
];

export const HEIGHT_PERCENTILE_FAQS: readonly FAQItem[] = [
  {
    question: 'What standards does this use?',
    answer:
      'WHO Child Growth Standards length/height-for-age (WHO2006 LMS, birth through 60 completed months). Official tables: https://www.who.int/tools/child-growth-standards/standards/length-height-for-age',
  },
  {
    question: 'How is the percentile calculated?',
    answer:
      'z = ((X/M)^L − 1)/(L×S) when L ≠ 0; otherwise ln(X/M)/S. WHO applies the ±3 SD tail adjustment before Φ(z). Percentile = 100 × Φ(z). See WHO computation notes: https://cdn.who.int/media/docs/default-source/child-growth/growth-reference-5-19-years/computation.pdf',
  },
  {
    question: 'Length or standing height?',
    answer:
      'Before 24 completed months, WHO expects recumbent length. From 24 months onward, standing height. The same WHO LMS table applies; only the recommended measurement technique changes.',
  },
  {
    question: 'Does a high or low percentile mean my child is unhealthy?',
    answer:
      'No. Percentiles describe how your child compares to the WHO reference population — not a target. The 50th percentile is not “healthier” than other values. Trends over time matter more than one reading.',
  },
  {
    question: 'Is child data stored?',
    answer:
      'No. Age, sex, and measurements stay in your browser for this session. Share uses only the public page URL.',
  },
];
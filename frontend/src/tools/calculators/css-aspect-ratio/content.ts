import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CSS_AR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is-aspect-ratio-css', label: 'What is aspect ratio CSS?' },
  {
    id: 'how-to-calculate',
    label: 'How to calculate CSS image aspect ratio?',
  },
  { id: 'related-tools', label: 'Other aspect ratio related calculators' },
  { id: 'css-aspect-faq', label: 'FAQs' },
];

export const CSS_AR_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I find the aspect ratio of my screen?',
    answer:
      'Note the screen width and height in pixels, divide width ÷ height, then simplify (for example 1920÷1080 → 16:9). Compare the simplified pair to common presets like 16:9, 16:10, or 4:3.',
  },
  {
    question: 'Can aspect ratio be negative?',
    answer:
      'No. Valid layout width and height are positive, so the ratio width÷height is positive. Zero height is invalid.',
  },
  {
    question: 'What is screen size?',
    answer:
      'Screen size usually means the diagonal measurement (for example 15.6 inches). Aspect ratio is the width:height proportion and is independent of the diagonal length.',
  },
  {
    question: 'What is the aspect ratio of Apple iPhone 13 Pro?',
    answer:
      'Apple does not publish a single marketing “aspect ratio” label for every view. The iPhone 13 Pro Super Retina XDR display is commonly discussed near a tall portrait ratio (~19.5:9 class). Always verify current specs from Apple’s product documentation for the exact model and orientation you need.',
  },
];

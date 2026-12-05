import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PICTURE_FRAME_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'about-calculator', label: 'About the picture frame calculator' },
  {
    id: 'how-to-measure',
    label: 'How to measure a picture frame',
  },
  { id: 'formulas', label: 'Picture frame calculation formulas' },
  {
    id: 'examples',
    label: 'Examples for manually calculating custom picture frame sizes',
  },
  { id: 'collage-sizes', label: 'Collage picture frame sizes' },
  { id: 'size-standards', label: 'Picture frame size standards' },
];

export const PICTURE_FRAME_FAQS: readonly FAQItem[] = [
  {
    question: 'Is the mat opening the same as the outer frame size?',
    answer:
      'No. The opening is the visible window for the picture (plus optional fitting clearance). Mat outer adds margins. Outer frame then adds moulding (and optional frame clearance).',
  },
  {
    question: 'Does picture depth change the outer width and height?',
    answer:
      'Depth is reported for reference. Width and height of the outer frame come from the plan-view stack (picture/collage → mat → moulding), not from depth.',
  },
  {
    question: 'How does collage mode work?',
    answer:
      'Enter columns, rows, each picture’s size, and gaps. The grid width is C×Wp+(C−1)×Sh and height is R×Hp+(R−1)×Sv. That grid then receives the same mat and moulding logic as a single picture.',
  },
  {
    question: 'Are listed “standard” frame sizes universal?',
    answer:
      'No. Retail ready-made sizes vary by region and brand. Use the calculator for custom cuts; treat common sizes only as shopping starting points.',
  },
];

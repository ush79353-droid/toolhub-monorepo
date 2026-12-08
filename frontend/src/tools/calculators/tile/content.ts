import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TILE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'tile-gap', label: 'Gap Size' },
  { id: 'tile-install', label: 'Tile Installation Options' },
  { id: 'tile-faq', label: 'FAQs' },
];

export const TILE_FAQS: readonly FAQItem[] = [
  {
    question: 'How many tiles do I need?',
    answer:
      'Divide surface area by effective tile area (tile size plus grout gap), then round up. Optional wastage adds a planning buffer for cuts.',
  },
  {
    question: 'What does a negative gap mean?',
    answer:
      'A negative gap models overlap: effective size = tile size + gap. The calculator rejects overlaps that would make effective size ≤ 0.',
  },
  {
    question: 'Why round up?',
    answer:
      'You cannot buy a fraction of a tile or box. Quantities and boxes always use ceiling rounding—never round down.',
  },
  {
    question: 'Is the area method exact?',
    answer:
      'No. It is a planning estimate. Room shape, openings, orientation, and patterns can need more tiles than the simple area formula.',
  },
  {
    question: 'Does price include installation?',
    answer:
      'No. Optional price estimates tile material only—not labor, adhesive, or grout.',
  },
];

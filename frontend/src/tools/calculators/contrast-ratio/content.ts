import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  contrastRatio,
  formatContrastRatio,
  relativeLuminance,
} from './calculation';

export const CR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'cr-what', label: 'What is a color contrast ratio?' },
  {
    id: 'cr-howto',
    label: 'How to calculate the color contrast ratio between two colors?',
  },
  {
    id: 'cr-same',
    label: 'Is contrast ratio the same as color contrast ratio?',
  },
  { id: 'cr-good', label: 'What is a good contrast ratio?' },
  {
    id: 'cr-check',
    label:
      'How do I check the color contrast ratio with the color contrast checker?',
  },
  { id: 'cr-examples', label: 'Practical accessibility examples' },
  { id: 'cr-faq', label: 'FAQs' },
];

const Lb = relativeLuminance({ r: 0, g: 0, b: 0 });
const Lw = relativeLuminance({ r: 255, g: 255, b: 255 });
const blackWhite = contrastRatio(Lb, Lw);

export const EXAMPLES = {
  blackWhite,
  blackWhiteLabel: formatContrastRatio(blackWhite),
};

export const CR_FAQS: readonly FAQItem[] = [
  {
    question: 'Who comes up with the accessibility contrast ratio levels?',
    answer:
      'The W3C publishes the Web Content Accessibility Guidelines (WCAG). Contrast thresholds for text (1.4.3) and non-text UI (1.4.11) come from those success criteria.',
  },
  {
    question: 'Is a higher contrast ratio better?',
    answer:
      'Higher contrast usually improves readability of text, but extreme contrast is not always ideal for every design or user preference. Meet WCAG minima first, then refine for brand and comfort.',
  },
  {
    question: 'How do I calculate the color contrast ratio?',
    answer:
      'Convert each color to relative luminance L (sRGB → linear RGB with 0.2126/0.7152/0.0722 weights), then CR = (Llighter + 0.05) / (Ldarker + 0.05).',
  },
  {
    question: 'What is the difference between a contrast ratio AA and AAA?',
    answer:
      'AA and AAA are WCAG conformance levels with stricter numbers for AAA. For normal text, AA requires 4.5:1 and AAA requires 7:1. For large text, AA is 3:1 and AAA is 4.5:1.',
  },
  {
    question: 'What contrast ratio is required for normal text?',
    answer: 'WCAG AA: 4.5:1. WCAG AAA: 7:1.',
  },
  {
    question: 'What contrast ratio is required for large text?',
    answer:
      'WCAG AA: 3:1. WCAG AAA: 4.5:1. Large text means at least 18 pt regular or 14 pt bold (or CSS equivalents).',
  },
  {
    question: 'Does contrast ratio apply to buttons and icons?',
    answer:
      'Yes under WCAG 1.4.11 non-text contrast: UI components and graphical objects needed to understand content generally need at least 3:1 against adjacent colors. There is no general AAA numeric twin for that criterion.',
  },
  {
    question: 'Can I use any color combination on my website?',
    answer:
      'You can, but combinations that fail WCAG thresholds risk excluding users with low vision or in bright environments. Test critical text and controls.',
  },
  {
    question: 'What is the highest possible contrast ratio?',
    answer:
      '21:1 — pure black (#000000) against pure white (#FFFFFF) under the WCAG relative-luminance model.',
  },
  {
    question: 'What is the lowest possible contrast ratio?',
    answer: '1:1 — identical luminances (for example the same color twice).',
  },
];

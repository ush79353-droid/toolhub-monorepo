import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  inchesToCm,
  inchesToPixels,
  megapixels,
  pixelsToInches,
  requiredPpi,
  totalPixels,
} from './calculation';

export const PPS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'pps-density', label: 'What is pixel density?' },
  {
    id: 'pps-distance',
    label: 'What is the best PPI for different viewing distances?',
  },
  { id: 'pps-sizes', label: 'Standard print sizes' },
  {
    id: 'pps-compare',
    label: 'Pixel dimensions and print size comparison',
  },
  { id: 'pps-samples', label: 'Sample calculations with pixel density' },
  {
    id: 'pps-how',
    label: 'How to use our pixels to print size calculator',
  },
  { id: 'pps-more', label: 'Want to learn more?' },
  { id: 'pps-faq', label: 'FAQs' },
];

const w = 3000;
const h = 2000;
const ppi = 300;

export const EXAMPLES = {
  w,
  h,
  ppi,
  widthIn: pixelsToInches(w, ppi),
  heightIn: pixelsToInches(h, ppi),
  widthCm: inchesToCm(pixelsToInches(w, ppi)),
  heightCm: inchesToCm(pixelsToInches(h, ppi)),
  pixels: totalPixels(w, h),
  mp: megapixels(w, h),
  reqPpiW: requiredPpi(3600, 12),
  reqPpiH: requiredPpi(2400, 8),
  photo8x10w: inchesToPixels(8, 300),
  photo8x10h: inchesToPixels(10, 300),
  photo4x6w: inchesToPixels(4, 300),
  photo4x6h: inchesToPixels(6, 300),
};

export const PPI_COMPARE_ROWS = [
  72, 96, 150, 200, 240, 300, 350,
].map((p) => ({
  ppi: p,
  widthIn: pixelsToInches(3000, p),
  heightIn: pixelsToInches(2000, p),
}));

export const STANDARD_PRINTS: readonly {
  name: string;
  widthIn: number;
  heightIn: number;
}[] = [
  { name: 'Letter', widthIn: 8.5, heightIn: 11 },
  { name: 'Legal', widthIn: 8.5, heightIn: 14 },
  { name: 'Tabloid', widthIn: 11, heightIn: 17 },
  { name: 'A3', widthIn: 11.69, heightIn: 16.54 },
  { name: 'A4', widthIn: 8.27, heightIn: 11.69 },
  { name: 'A5', widthIn: 5.83, heightIn: 8.27 },
  { name: '4 × 6', widthIn: 4, heightIn: 6 },
  { name: '5 × 7', widthIn: 5, heightIn: 7 },
  { name: '8 × 10', widthIn: 8, heightIn: 10 },
  { name: '8 × 12', widthIn: 8, heightIn: 12 },
  { name: '10 × 15', widthIn: 10, heightIn: 15 },
  { name: '11 × 14', widthIn: 11, heightIn: 14 },
  { name: '12 × 18', widthIn: 12, heightIn: 18 },
  { name: '16 × 20', widthIn: 16, heightIn: 20 },
  { name: '18 × 24', widthIn: 18, heightIn: 24 },
  { name: '20 × 30', widthIn: 20, heightIn: 30 },
  { name: '24 × 36', widthIn: 24, heightIn: 36 },
];

export const PPS_FAQS: readonly FAQItem[] = [
  {
    question: 'How many pixels are needed for a good-quality print?',
    answer:
      'It depends on physical print size, viewing distance, and target PPI. A common high-quality target is about 300 PPI at normal viewing distance, which means pixels ≈ inches × 300 on each side.',
  },
  {
    question: 'What pixel resolution is needed for an 8 × 10 print?',
    answer: `At 300 PPI you need about ${EXAMPLES.photo8x10w} × ${EXAMPLES.photo8x10h} pixels. Lower PPI needs fewer pixels but may look softer up close.`,
  },
  {
    question: 'How many pixels are needed for a 4 × 6 print?',
    answer: `At 300 PPI: about ${EXAMPLES.photo4x6w} × ${EXAMPLES.photo4x6h} pixels.`,
  },
  {
    question: 'What is the difference between PPI and DPI?',
    answer:
      'PPI (pixels per inch) is digital image density for layout. DPI (dots per inch) is printer ink/toner spot density. They are related in workflow talk but not interchangeable; printers often use multiple dots per image pixel.',
  },
  {
    question: 'Does increasing PPI improve image quality?',
    answer:
      'Only if you also have (or resample toward) enough pixels for the print size. Changing a PPI tag alone without more pixel data does not invent detail.',
  },
  {
    question: 'What is the best PPI for printing photos?',
    answer:
      '300 PPI is a common high-quality target for close viewing. Larger prints viewed from farther away can look excellent at lower PPI. Treat 300 as a guideline, not a law.',
  },
  {
    question: 'How do I calculate print size from pixels?',
    answer:
      'Print size (inches) = pixel dimensions ÷ PPI. Convert inches × 2.54 for centimeters or × 25.4 for millimeters.',
  },
  {
    question: 'How do I calculate PPI from print size?',
    answer:
      'PPI = pixel dimensions ÷ print dimensions (same side, in inches).',
  },
  {
    question: 'Can I print a low-resolution image at a large size?',
    answer:
      'Yes, but effective PPI drops and pixelation may show at close range. Greater viewing distance, softer subjects, and careful sharpening can help; upscaling does not recover lost detail.',
  },
  {
    question: "Does changing PPI change the image's pixel dimensions?",
    answer:
      'Not by itself. Metadata PPI can change without resampling. Resampling (interpolate) changes pixel counts and can change file size and detail.',
  },
  {
    question: 'What is the relationship between megapixels and print size?',
    answer:
      'Megapixels = (W × H) / 1,000,000. More megapixels allow larger prints at a chosen PPI, or higher PPI at a fixed print size.',
  },
];

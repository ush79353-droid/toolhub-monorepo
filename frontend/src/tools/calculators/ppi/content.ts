import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  horizontalPpi,
  megapixels,
  pixelsPerCmFromPpi,
  screenDiagonalPpi,
  totalPixels,
  verticalPpi,
} from './calculation';

export const PPI_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ppi-def', label: 'PPI definition: What is PPI?' },
  { id: 'ppi-formula', label: 'Formula for calculating PPI' },
  { id: 'ppi-density', label: 'Definition of pixel density' },
  { id: 'ppi-dpi', label: 'DPI and PPI: What is the difference?' },
  {
    id: 'ppi-example',
    label: 'Using the pixels per inch calculator: an example',
  },
  { id: 'ppi-vs-dpi', label: 'PPI vs DPI differences' },
  { id: 'ppi-matter', label: 'Does PPI really matter?' },
  {
    id: 'ppi-good',
    label: 'How many pixels per inch is a good PPI value?',
  },
  { id: 'ppi-faq', label: 'FAQs' },
];

export const EXAMPLES = {
  ppiX: horizontalPpi(3000, 10),
  ppiY: verticalPpi(2000, 6.66666666667),
  photoPpiX: horizontalPpi(2400, 8),
  photoPpiY: verticalPpi(3000, 10),
  screenPpi: screenDiagonalPpi(1920, 1080, 24),
  ppc300: pixelsPerCmFromPpi(300),
  mp12: megapixels(4000, 3000),
  pixels12: totalPixels(4000, 3000),
};

export const PPI_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate PPI from screen diagonal?',
    answer:
      'Use PPI = √(W² + H²) / D, where W and H are horizontal and vertical pixel counts and D is the diagonal in inches. Convert cm/mm diagonals to inches first.',
  },
  {
    question: 'How do I calculate PPI from pixel width and height?',
    answer:
      'Compute PPIₓ = Wpx / Win and PPIᵧ = Hpx / Hin. When aspect ratios match, both equal the effective PPI. If they differ, report both — do not silently average incompatible values.',
  },
  {
    question: 'What is the PPI for a 1920 × 1080 screen?',
    answer: `Pixel counts alone are not enough. You need the physical diagonal (or width/height). Example: 1920×1080 on a 24-inch diagonal is about ${EXAMPLES.screenPpi.toFixed(2)} PPI.`,
  },
  {
    question: 'What is the difference between PPI and DPI?',
    answer:
      'PPI is digital pixel density (image/display). DPI is printer ink/toner dot density. One image pixel may be rendered with many printer dots.',
  },
  {
    question: 'What is a good PPI for printing?',
    answer:
      'Around 240–300 PPI is a common close-viewing photo target. Larger prints viewed farther away can look excellent at lower PPI. Treat values as guidelines.',
  },
  {
    question: 'Does higher PPI mean better image quality?',
    answer:
      'Higher PPI packs more pixels into the same physical size, which can look sharper up close — but only if the source has enough pixels. Metadata changes alone do not invent detail.',
  },
  {
    question: 'How many pixels are required for 300 PPI?',
    answer:
      'Pixels = inches × PPI on each side. An 8×10 print at 300 PPI needs 2400×3000 pixels.',
  },
  {
    question: 'Can I change PPI without changing pixel dimensions?',
    answer:
      'Yes for metadata/layout PPI. That changes physical print size interpretation without resampling. Resampling changes the actual pixel grid.',
  },
  {
    question: 'What is the PPI of a 4K monitor?',
    answer:
      '4K usually means 3840×2160 pixels, but PPI still requires the diagonal size. A 27-inch 4K panel is denser than a 43-inch 4K TV.',
  },
  {
    question: 'Can PPI be higher than DPI?',
    answer:
      'They measure different things, so comparing them as a single ranking is misleading. A printer can use high DPI while your image is prepared at a different PPI.',
  },
  {
    question: 'How do I convert PPI to pixels per centimeter?',
    answer: `Pixels/cm = PPI / 2.54. Example: 300 PPI ≈ ${EXAMPLES.ppc300.toFixed(2)} pixels/cm.`,
  },
];

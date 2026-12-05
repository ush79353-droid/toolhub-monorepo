import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PIXEL_AR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'pixel-aspect-ratio', label: 'Pixel Aspect Ratio' },
  {
    id: 'how-to-calculate',
    label: 'How Do I Calculate Pixel Aspect Ratio?',
  },
  { id: 'related-tools', label: 'Other Related Tools' },
  { id: 'pixel-aspect-faq', label: 'FAQs' },
];

export const PIXEL_AR_FAQS: readonly FAQItem[] = [
  {
    question: 'What does a 4:5 pixel aspect ratio indicate?',
    answer:
      'In everyday image talk, 4:5 usually means a portrait-shaped display aspect ratio (DAR): four units of width for every five of height (for example 1080 × 1350). That is not the same as a non-square pixel aspect ratio (PAR). With square pixels (PAR 1:1), DAR equals frame width ÷ frame height.',
  },
  {
    question: 'How do I know if I have a widescreen pixel aspect ratio?',
    answer:
      'Measure width and height in pixels, divide width ÷ height, and simplify with the GCD. Compare the result with common widescreen formats—16:9 (≈1.778) is the most common HD/FHD widescreen DAR.',
  },
  {
    question: 'What is the aspect ratio of 1920 × 1080?',
    answer:
      '1920 and 1080 share a GCD of 120, so 1920÷120 : 1080÷120 simplifies to 16:9.',
  },
  {
    question: 'What is the aspect ratio of 1280 × 720?',
    answer:
      '1280 and 720 share a GCD of 80, so the simplified display aspect ratio is 16:9.',
  },
  {
    question: 'What is a 1:1 aspect ratio?',
    answer:
      'A 1:1 aspect ratio means width and height are equal—a square frame. Example: 1080 × 1080.',
  },
  {
    question: 'How do I calculate image width from aspect ratio?',
    answer:
      'Width = Height × (RatioWidth ÷ RatioHeight). Example: height 1080 at 16:9 → 1080 × 16 ÷ 9 = 1920 px. This calculator rounds to whole pixels and shows the actual simplified ratio afterward.',
  },
  {
    question: 'How do I calculate image height from aspect ratio?',
    answer:
      'Height = Width × (RatioHeight ÷ RatioWidth). Example: width 1920 at 16:9 → 1920 × 9 ÷ 16 = 1080 px.',
  },
  {
    question:
      'What is the difference between pixel aspect ratio and display aspect ratio?',
    answer:
      'Pixel aspect ratio (PAR) describes the shape of each sample (square pixels are 1:1). Display aspect ratio (DAR) describes the shape of the whole frame. For square-pixel images and video, DAR = frame width ÷ frame height. For non-square pixels, DAR = (frame width ÷ frame height) × PAR. This calculator focuses on DAR from integer pixel dimensions assuming PAR 1:1.',
  },
];

import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PORTRAIT_AR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'what-is-portrait-aspect',
    label: 'What is the aspect ratio of a portrait photo or video?',
  },
  {
    id: 'how-to-calculate',
    label: 'How do I calculate portrait aspect ratio?',
  },
  { id: 'related-tools', label: 'Other related tools' },
  { id: 'portrait-aspect-faq', label: 'FAQs' },
];

export const PORTRAIT_AR_FAQS: readonly FAQItem[] = [
  {
    question: 'Is 4:5 aspect ratio good for portrait photography?',
    answer:
      'Yes—4:5 is a vertically oriented ratio used for many portrait photos and social feed images. Example: 1080 × 1350 px.',
  },
  {
    question: 'How do I adapt my image to a 2:3 portrait aspect ratio?',
    answer:
      'If you know height: Width = Height × 2 ÷ 3. If you know width: Height = Width × 3 ÷ 2. Example: width 1000 px → height 1500 px (1000 × 1500).',
  },
  {
    question: 'What is a 9:16 portrait aspect ratio?',
    answer:
      '9:16 is a tall vertical format common for smartphone video, Stories, Shorts, and TikTok-style clips. Example: 1080 × 1920 px.',
  },
  {
    question: 'What is the difference between 4:5 and 9:16?',
    answer:
      '4:5 is less tall relative to its width (closer to a classic portrait still). 9:16 is much taller and narrower—typical full-screen phone video. Both are vertical formats.',
  },
  {
    question: 'How do I calculate image height from width?',
    answer:
      'Height = Width × RatioHeight ÷ RatioWidth. For 9:16 with width 1080: 1080 × 16 ÷ 9 = 1920.',
  },
  {
    question: 'Can I convert a landscape image into portrait format?',
    answer:
      'Changing the target ratio usually requires cropping, letterboxing, or padding. Matching new width/height alone does not guarantee that all original content fits without crop.',
  },
  {
    question: 'Does changing aspect ratio reduce image quality?',
    answer:
      'The ratio itself does not set quality. Softening or pixelation depends on how you resize, the original resolution, and export settings.',
  },
];

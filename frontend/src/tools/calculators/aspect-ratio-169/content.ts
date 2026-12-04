import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AR169_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is-169', label: 'What is a 16:9 aspect ratio?' },
  { id: 'tutorial', label: 'How to use this calculator' },
  {
    id: 'how-to-calculate',
    label: 'How do I calculate 16:9 aspect ratio of an image?',
  },
  { id: 'related-tools', label: 'Other related tools' },
  { id: 'aspect-169-faq', label: 'FAQs' },
];

export const AR169_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I know if the aspect ratio of my image is 16:9?',
    answer:
      'Check the image width and height, then divide width ÷ height. If the result is approximately 1.7778, the image is 16:9. Example: 1920 ÷ 1080 ≈ 1.7778. Rounded or cropped dimensions may produce small differences.',
  },
  {
    question: 'What is the difference between 16:9 and 16:10?',
    answer:
      '16:9 ≈ 1.7778 (16 ÷ 9). 16:10 = 1.6 exactly. At the same width, 16:9 is shorter (more cinematic); 16:10 gives more vertical space.',
  },
  {
    question: 'What are common 16:9 resolutions?',
    answer:
      'Full HD 1920×1080, HD 1280×720, and 4K UHD 3840×2160 are common 16:9 sizes. Enter any width or height here to get the matching side.',
  },
  {
    question: 'Can I use centimeters or inches?',
    answer:
      'Yes. Choose px, cm, mm, in, or m. Changing units converts the physical size (pixels use the CSS reference of 96 px per inch).',
  },
];

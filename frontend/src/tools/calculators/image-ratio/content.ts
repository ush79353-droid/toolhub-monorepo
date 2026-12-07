import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  heightFromWidth,
  scaleByPercent,
  simplifyAspectRatio,
} from './calculation';

export const IR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ir-what', label: 'What is aspect ratio?' },
  {
    id: 'ir-1920',
    label: '1920×1080 aspect ratio and 16:9 aspect ratio differences',
  },
  {
    id: 'ir-resolution',
    label: 'The resolution calculator (image ratio calculator)',
  },
  { id: 'ir-practice', label: 'Image size converter in practice' },
  { id: 'ir-faq', label: 'FAQs' },
];

export const EXAMPLES = {
  fhd: simplifyAspectRatio(1920, 1080),
  hd720: simplifyAspectRatio(1280, 720),
  svga: simplifyAspectRatio(800, 600),
  h2_from_1280: heightFromWidth(1920, 1080, 1280),
  w2_pct20: scaleByPercent(1920, -20),
  h2_pct20: scaleByPercent(1080, -20),
};

export const RESOLUTION_TABLE = [
  { resolution: '1280 × 720', ratio: '16:9' },
  { resolution: '1920 × 1080', ratio: '16:9' },
  { resolution: '2560 × 1440', ratio: '16:9' },
  { resolution: '3840 × 2160', ratio: '16:9' },
  { resolution: '800 × 600', ratio: '4:3' },
  { resolution: '2048 × 1536', ratio: '4:3' },
] as const;

export const IR_FAQS: readonly FAQItem[] = [
  {
    question: 'What is aspect ratio?',
    answer:
      'Aspect ratio is the proportional relationship between image width and height, usually written W:H after simplifying by their greatest common divisor. It describes shape, not absolute pixel count.',
  },
  {
    question: 'How do I calculate image aspect ratio?',
    answer:
      'Divide width and height by gcd(W, H). Example: gcd(1920, 1080) = 120 → 16:9. The calculator performs this simplification automatically.',
  },
  {
    question: 'What is the difference between 1920×1080 and 16:9?',
    answer:
      '1920×1080 is a pixel resolution (exact width and height). 16:9 is the aspect ratio shared by many resolutions, including 1280×720 and 3840×2160.',
  },
  {
    question: 'How do I resize an image without changing its aspect ratio?',
    answer:
      'Scale both sides by the same factor. If you set a new width W2, use H2 = H1 · (W2 / W1). Percentage resize uses W2 = W1 · (1 + A/100) and the same factor for height.',
  },
  {
    question: 'How do I calculate image height from width?',
    answer:
      'H2 = H1 · (W2 / W1), which is equivalent to H2 = W2 / (W1 / H1) when the original ratio R = W1 / H1 is preserved.',
  },
  {
    question: 'How do I calculate image width from height?',
    answer:
      'W2 = W1 · (H2 / H1), or W2 = H2 · R when R = W1 / H1.',
  },
  {
    question: 'What is the aspect ratio of a 1080p image?',
    answer:
      'Standard 1080p is 1920 × 1080 pixels, which simplifies to 16:9.',
  },
  {
    question: 'What is the aspect ratio of a 4K image?',
    answer:
      'Standard UHD 4K is 3840 × 2160 pixels, also 16:9. Cinema scopes like 2.39:1 are different aspect ratios at various resolutions.',
  },
  {
    question: "What happens if I change an image's aspect ratio?",
    answer:
      'Stretching changes proportions and can distort subjects. Alternatives are cropping to the new ratio or letterboxing/pillarboxing with empty bars so the original ratio stays intact inside a different frame.',
  },
];

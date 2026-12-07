import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  calculateHeightFromRatio,
  decimalAspectRatio,
  gcd,
  simplifyAspectRatio,
} from './calculation';

export const AR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ar-what', label: 'What is aspect ratio?' },
  { id: 'ar-howto', label: 'How to calculate aspect ratio?' },
  { id: 'ar-screen', label: 'What is screen size?' },
  { id: 'ar-calc-screen', label: 'How to calculate screen size?' },
  { id: 'ar-faq', label: 'FAQs' },
];

const simplified = simplifyAspectRatio(1920, 1080);
const g = gcd(1920, 1080);
const dec = decimalAspectRatio(1920, 1080);
const h = calculateHeightFromRatio(1920, 16, 9);

export const EXAMPLES = {
  gcd: g,
  ratioLabel: simplified.ratioLabel,
  decimal: dec,
  heightFromWidth: h,
};

export const RESOLUTION_TABLE: readonly {
  ratio: string;
  width: number;
  height: number;
  name: string;
}[] = [
  { ratio: '4:3', width: 640, height: 480, name: 'VGA' },
  { ratio: '16:9', width: 1280, height: 720, name: 'HD' },
  { ratio: '16:9', width: 1920, height: 1080, name: 'Full HD' },
  { ratio: '16:9', width: 2560, height: 1440, name: 'QHD' },
  { ratio: '16:9', width: 3840, height: 2160, name: '4K UHD' },
  { ratio: '16:9', width: 7680, height: 4320, name: '8K UHD' },
  { ratio: '16:10', width: 1920, height: 1200, name: 'WUXGA' },
  { ratio: '21:9', width: 2560, height: 1080, name: 'Ultrawide' },
  { ratio: '21:9', width: 3440, height: 1440, name: 'Ultrawide' },
];

export const AR_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I find the aspect ratio of my screen?',
    answer:
      'Note the pixel width and height (display settings or a screenshot), divide width by height for the decimal ratio, then simplify with the GCD so both sides are whole numbers—for example 1920×1080 becomes 16:9.',
  },
  {
    question: 'How do I calculate a 16:9 aspect ratio?',
    answer:
      'Keep width/height = 16/9. If width is known, height = width × 9 / 16. If height is known, width = height × 16 / 9. Example: width 1920 → height 1080.',
  },
  {
    question: 'What is the most common aspect ratio?',
    answer:
      '16:9 dominates modern TVs, monitors, and HD/4K video. Photography still often uses 3:2 or 4:3; social feeds frequently use 1:1, 4:5, or 9:16.',
  },
  {
    question: 'What is the difference between 16:9 and 4:3?',
    answer:
      '16:9 is wider (≈1.778) and suits cinematic and HD video. 4:3 is closer to square (1.333) and was common on older TVs and some cameras. The same diagonal size yields different width and height.',
  },
  {
    question: 'What aspect ratio is best for social media?',
    answer:
      'It depends on the platform and placement: feed posts often favor 1:1 or 4:5, Stories/Reels/TikTok favor 9:16, and YouTube thumbnails/players commonly expect 16:9. Check each platform’s current safe-area guidance.',
  },
  {
    question: "How do I change an image's aspect ratio without stretching it?",
    answer:
      'Crop to the target ratio, or letterbox/pillarbox with padding. Scaling both axes by the same factor keeps proportions; stretching one axis independently distorts the image.',
  },
  {
    question: 'What is a 21:9 aspect ratio?',
    answer:
      '21:9 is an ultrawide display and cinema-adjacent proportion (decimal ≈2.333). Many panels labeled 21:9 use nearby pixel ratios such as 2560×1080 or 3440×1440 (exactly 43:18).',
  },
  {
    question: 'What is the difference between resolution and aspect ratio?',
    answer:
      'Resolution is the pixel count (for example 1920×1080). Aspect ratio is the simplified proportional relationship between those sides (16:9). Many resolutions share one aspect ratio.',
  },
];

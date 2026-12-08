import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  diagonalToMeters,
  minimalViewingDistance,
  optimalViewingDistance,
  screenHeightFromDiagonal,
  screenPpi,
  screenWidthFromDiagonal,
} from './calculation';

export const TVS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'tvs-res', label: 'What is TV resolution?' },
  { id: 'tvs-sizes', label: 'What are TV screen sizes?' },
  { id: 'tvs-distance', label: 'How to calculate the ideal TV distance?' },
  {
    id: 'tvs-example',
    label: 'TV distance and TV screen size calculations example',
  },
  { id: 'tvs-faq', label: 'FAQs' },
];

const d = diagonalToMeters(45, 'in');
const w = screenWidthFromDiagonal(d, 16, 9);
const h = screenHeightFromDiagonal(d, 16, 9);
const dopt = optimalViewingDistance(w, 30);
const dmin = minimalViewingDistance(w, 1920);
const ppi = screenPpi(1920, 1080, 45);

export const EXAMPLES = {
  diagonalM: d,
  widthM: w,
  heightM: h,
  widthCm: w * 100,
  heightCm: h * 100,
  dopt,
  dmin,
  ppi,
};

export const RESOLUTION_LIST: readonly {
  label: string;
  pixels: string;
}[] = [
  { label: '480p', pixels: '854 × 480' },
  { label: '720p', pixels: '1280 × 720' },
  { label: '1080p', pixels: '1920 × 1080' },
  { label: '1440p', pixels: '2560 × 1440' },
  { label: '4K (2160p)', pixels: '3840 × 2160' },
  { label: '8K (4320p)', pixels: '7680 × 4320' },
];

export const TVS_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the ideal TV viewing distance?',
    answer:
      'Ideal (optimal) distance here is Dopt = W / (2 tan(θ/2)) from screen width and your chosen horizontal viewing angle. It is a geometry target, not a single universal sofa rule.',
  },
  {
    question: 'How do I calculate TV screen size?',
    answer:
      'Marketing size is the diagonal. Width W = S·a/√(a²+b²) and height H = S·b/√(a²+b²) for aspect a:b (default 16:9).',
  },
  {
    question: 'How far should I sit from a 55-inch TV?',
    answer:
      'It depends on aspect, angle, and resolution. Enter 55″ in the calculator with your preferred θ and resolution to read Dopt and the 1′ acuity Dmin.',
  },
  {
    question: 'What is the difference between 1080p and 4K?',
    answer:
      '1080p is typically 1920×1080; 4K UHD is 3840×2160 — four times the pixels on a 16:9 frame, so higher PPI at the same diagonal and a closer theoretical Dmin.',
  },
  {
    question: 'Does a bigger TV require a greater viewing distance?',
    answer:
      'For a fixed viewing angle, yes: larger width increases Dopt proportionally. You can sit closer if you accept a wider FOV.',
  },
  {
    question: 'What is the best TV resolution?',
    answer:
      '“Best” depends on size and seating. Higher resolution raises PPI and can support closer seating before pixels resolve; room size and content still matter.',
  },
  {
    question: 'How do I calculate TV width from diagonal size?',
    answer:
      'For 16:9, W = S × 16 / √337. For other a:b, W = S × a / √(a²+b²).',
  },
  {
    question: 'How does PPI affect image quality?',
    answer:
      'PPI = √(Nh²+Nv²)/Sin. Higher PPI packs more pixels per inch, so structure stays sharper at a given distance — until other factors (motion, compression, panel) dominate.',
  },
];

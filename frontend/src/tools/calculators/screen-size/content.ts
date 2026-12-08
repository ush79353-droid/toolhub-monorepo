import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  inchesToCm,
  screenArea,
  screenHeightFromDiagonal,
  screenWidthFromDiagonal,
} from './calculation';

export const SS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ss-aspect', label: 'What is the aspect ratio?' },
  { id: 'ss-phone', label: 'What does a 5.8-inch phone mean?' },
  { id: 'ss-how', label: 'How can I use the screen size calculator?' },
  { id: 'ss-curved', label: 'How to measure a curved TV screen size' },
  { id: 'ss-manual', label: 'How to calculate screen size manually' },
  { id: 'ss-compare', label: 'Screen size comparison' },
  { id: 'ss-viewing', label: 'Screen size and viewing distance' },
  { id: 'ss-faq', label: 'FAQs' },
];

function dims(diagonal: number, a: number, b: number) {
  const w = screenWidthFromDiagonal(diagonal, a, b);
  const h = screenHeightFromDiagonal(diagonal, a, b);
  return { w, h, area: screenArea(w, h) };
}

export const EXAMPLES = {
  phone: dims(5.8, 16, 9),
  tv55: dims(55, 16, 9),
  tv65: dims(65, 16, 9),
  uw34: dims(34, 21, 9),
  crt20: dims(20, 4, 3),
  wide120: dims(120, 16, 9),
  cm55: inchesToCm(55),
};

export const COMPARISON_ROWS = [
  { name: '24″ monitor', d: 24, a: 16, b: 9 },
  { name: '27″ monitor', d: 27, a: 16, b: 9 },
  { name: '32″ monitor', d: 32, a: 16, b: 9 },
  { name: '34″ ultrawide', d: 34, a: 21, b: 9 },
  { name: '43″ television', d: 43, a: 16, b: 9 },
  { name: '50″ television', d: 50, a: 16, b: 9 },
  { name: '55″ television', d: 55, a: 16, b: 9 },
  { name: '65″ television', d: 65, a: 16, b: 9 },
  { name: '75″ television', d: 75, a: 16, b: 9 },
  { name: '85″ television', d: 85, a: 16, b: 9 },
].map((row) => {
  const { w, h, area } = dims(row.d, row.a, row.b);
  return {
    name: row.name,
    diagonal: row.d,
    aspect: `${row.a}:${row.b}`,
    width: w,
    height: h,
    area,
  };
});

export const SS_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate diagonal screen size?',
    answer:
      'Use the Pythagorean theorem: D = √(W² + H²). Measure width and height in the same units, then take the square root of the sum of squares.',
  },
  {
    question: 'How do I calculate screen size?',
    answer:
      'From diagonal D and aspect a:b, W = D·a/√(a²+b²) and H = D·b/√(a²+b²). Area = W×H. Or enter W and H to solve for D.',
  },
  {
    question: 'How big is a 16:9 screen?',
    answer:
      'It depends on the diagonal. A 55″ 16:9 panel is about 47.9″ × 27.0″; a 65″ panel is about 56.7″ × 31.9″.',
  },
  {
    question: 'How wide is a 120-inch screen?',
    answer: `For 16:9, width ≈ ${EXAMPLES.wide120.w.toFixed(1)} in (${inchesToCm(EXAMPLES.wide120.w).toFixed(0)} cm) and height ≈ ${EXAMPLES.wide120.h.toFixed(1)} in.`,
  },
  {
    question: 'What does a 5.8-inch phone screen mean?',
    answer:
      'Manufacturers quote the diagonal of the visible panel. Width and height still depend on aspect ratio (often near 16:9 or taller).',
  },
  {
    question: 'What is a 16:9 aspect ratio?',
    answer:
      'Width is 16 parts for every 9 parts of height (W/H = 16/9 ≈ 1.778). It is the common HDTV and many monitor standard.',
  },
  {
    question: 'How do I calculate screen width from diagonal?',
    answer:
      'W = D × a / √(a² + b²) for aspect a:b. Example: 55″ 16:9 → W ≈ 47.94″.',
  },
  {
    question: 'How do I calculate screen height from diagonal?',
    answer:
      'H = D × b / √(a² + b²). Example: 55″ 16:9 → H ≈ 26.96″.',
  },
  {
    question: 'What is the difference between 16:9 and 21:9?',
    answer:
      '21:9 is wider relative to height (ultrawide). At the same diagonal, 21:9 is wider and shorter than 16:9.',
  },
  {
    question: 'How do I measure a curved TV?',
    answer:
      'Marketed size is still the rectangular diagonal. Curvature (e.g. 1800R) is a separate radius. Chord ≈ width; arc is longer along the panel; sagitta is curve depth.',
  },
  {
    question: 'What does 1000R mean on a curved monitor?',
    answer:
      'The panel approximates a circle with radius 1000 mm. Smaller R means a tighter curve. It is not the screen diagonal.',
  },
  {
    question: 'How do I convert screen inches to centimeters?',
    answer: `Multiply by 2.54. Example: 55 in × 2.54 = ${EXAMPLES.cm55} cm.`,
  },
  {
    question: 'Does screen resolution affect physical screen size?',
    answer:
      'No. Resolution is pixel count (e.g. 3840×2160). Physical size is inches/cm of the panel. PPI links the two when both are known.',
  },
];

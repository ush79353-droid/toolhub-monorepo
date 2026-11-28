import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SUNGLASSES_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Sunglasses Size Calculator' },
  { id: 'what', label: 'What Is a Sunglasses Size Calculator?' },
  { id: 'how-sizes', label: 'How Sunglasses Sizes Work' },
  { id: 'measure-face', label: 'How to Measure Your Face for Sunglasses' },
  { id: 'temple-temple', label: 'How to Measure Temple-to-Temple Width' },
  { id: 'read-numbers', label: 'How to Read Sunglasses Size Numbers' },
  { id: '52-18-140', label: 'What Does 52-18-140 Mean on Glasses?' },
  { id: 'lens-w', label: 'What Is Lens Width?' },
  { id: 'bridge', label: 'What Is Bridge Width?' },
  { id: 'temple', label: 'What Is Temple Length?' },
  { id: 'frame-w', label: 'What Is Frame Width?' },
  { id: 'nominal', label: 'How to Calculate Nominal Frame Width' },
  { id: 'chart', label: 'Sunglasses Size Chart' },
  { id: 'small', label: 'Small Sunglasses Frames' },
  { id: 'medium', label: 'Medium Sunglasses Frames' },
  { id: 'large', label: 'Large Sunglasses Frames' },
  { id: 'xl', label: 'Extra-Large Sunglasses Frames' },
  { id: 'round', label: 'Sunglasses for Round Faces' },
  { id: 'square', label: 'Sunglasses for Square Faces' },
  { id: 'oval', label: 'Sunglasses for Oval Faces' },
  { id: 'heart', label: 'Sunglasses for Heart-Shaped Faces' },
  { id: 'diamond', label: 'Sunglasses for Diamond-Shaped Faces' },
  { id: 'oblong', label: 'Sunglasses for Oblong Faces' },
  { id: 'too-small', label: 'How to Know If Sunglasses Are Too Small' },
  { id: 'too-big', label: 'How to Know If Sunglasses Are Too Big' },
  { id: 'fit', label: 'How Sunglasses Should Fit' },
  { id: 'narrow', label: 'Sunglasses for Narrow Faces' },
  { id: 'wide', label: 'Sunglasses for Wide Faces' },
  { id: 'aviator', label: 'Choosing Aviator Sunglasses' },
  { id: 'oversized', label: 'Choosing Oversized Sunglasses' },
  { id: 'mistakes', label: 'Common Sunglasses Sizing Mistakes' },
  { id: 'shape-vs-size', label: 'Frame Shape vs. Frame Size' },
  { id: 'tips', label: 'Sunglasses Buying Tips' },
  { id: 'uv', label: 'UV Protection vs. Sunglasses Size' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'sunglasses-faq', label: 'Frequently Asked Questions' },
];

export const SUNGLASSES_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I determine my sunglasses size?',
    answer:
      'Measure face or temple-to-temple width, or read lens□bridge and temple markings on a pair that fits — then map to a frame-width chart.',
  },
  {
    question: 'What sunglasses size should I wear?',
    answer:
      'This tool suggests XS–XL from approximate frame-width bands. Brands vary — try on when you can.',
  },
  {
    question: 'How do I measure my face for sunglasses?',
    answer:
      'Measure cheekbone-to-cheekbone across the front; optionally measure temple-to-temple separately.',
  },
  {
    question: 'How do I measure frame width?',
    answer:
      'Measure overall outer width (often hinge to hinge). Do not assume 2×lens+bridge equals that width.',
  },
  {
    question: 'How do I measure lens width?',
    answer:
      'Horizontal width of one lens at the widest point, usually printed as the first number (e.g. 52).',
  },
  {
    question: 'How do I measure bridge width?',
    answer:
      'Distance over the nose between lenses — the middle number (e.g. 18).',
  },
  {
    question: 'How do I measure temple length?',
    answer:
      'Length of one arm from hinge to tip — often the last number (e.g. 140).',
  },
  {
    question: 'What does 52-18-140 mean?',
    answer:
      '52 mm lens width, 18 mm bridge, 140 mm temple. Overall frame width is not fully defined by those three alone.',
  },
  {
    question: 'What does 55-17-145 mean?',
    answer:
      'Larger lens (55), 17 mm bridge, 145 mm temple — often a larger frame than 52-18-140, but confirm overall width.',
  },
  {
    question: 'What is a standard sunglasses size?',
    answer:
      'There is no single global standard. Medium retail frames often sit near ~131–139 mm overall width on this Omega chart.',
  },
  {
    question: 'What is considered a small frame?',
    answer: 'On this chart: S ≈ 125–130 mm overall frame width.',
  },
  {
    question: 'What is considered a medium frame?',
    answer: 'On this chart: M ≈ 131–139 mm overall frame width.',
  },
  {
    question: 'What is considered a large frame?',
    answer: 'On this chart: L ≈ 140–148 mm overall frame width.',
  },
  {
    question: 'Are sunglasses sizes universal?',
    answer: 'No. Labeling and geometry differ by brand and style.',
  },
  {
    question: 'How should sunglasses fit my face?',
    answer:
      'Rest on the nose without pinching, temples secure behind ears, lenses covering eyes without resting heavily on cheeks.',
  },
  {
    question: 'Should sunglasses touch my cheeks?',
    answer:
      'Light contact can happen when smiling; constant heavy pressure usually means the frame is too small or low.',
  },
  {
    question: 'How do I know if sunglasses are too wide?',
    answer:
      'Large gaps at the temples, sliding, or a frame much wider than your face measurement (D ≫ 0).',
  },
  {
    question: 'How do I know if sunglasses are too narrow?',
    answer:
      'Pinching temples, marks on the sides of the head, or frame much narrower than face width (D ≪ 0).',
  },
  {
    question: 'What sunglasses suit a round face?',
    answer:
      'Often rectangular or angular frames that add contrast — fashion tips only.',
  },
  {
    question: 'What sunglasses suit a square face?',
    answer: 'Often round or oval frames that soften angles.',
  },
  {
    question: 'What sunglasses suit an oval face?',
    answer:
      'Many shapes work — rectangular, aviator, and wayfarer-inspired styles are common suggestions.',
  },
  {
    question: 'What sunglasses suit a heart-shaped face?',
    answer: 'Often oval or lightweight frames; avoid very heavy tops if they overwhelm.',
  },
  {
    question: 'What sunglasses suit a diamond-shaped face?',
    answer: 'Often oval, cat-eye, or soft rimless contours.',
  },
  {
    question: 'Are oversized sunglasses suitable for small faces?',
    answer:
      'Sometimes as a style choice, but they may sit wide or slip — check temple fit and coverage.',
  },
  {
    question: 'Does lens width determine total frame width?',
    answer:
      'No. Overall width also depends on bridge, endpieces, hinges, and rim thickness.',
  },
  {
    question: 'How do I convert inches to millimeters?',
    answer: 'Multiply inches by 25.4.',
  },
  {
    question: 'Can I measure sunglasses with a ruler?',
    answer:
      'Yes — a millimeter ruler or calipers works for lens, bridge, temple, and overall width.',
  },
  {
    question: 'What is the difference between frame width and temple length?',
    answer:
      'Frame width is across the front; temple length is along the arm from hinge to tip.',
  },
  {
    question: 'Are prescription glasses sizes the same as sunglasses sizes?',
    answer:
      'They use the same marking convention, but a sunglass model may still fit differently.',
  },
  {
    question: 'Does sunglasses size affect UV protection?',
    answer:
      'No. Size affects coverage and fit; UV protection depends on lens treatment and certification.',
  },
];

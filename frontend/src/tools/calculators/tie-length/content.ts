import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TIE_LENGTH_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Tie Length Calculator' },
  { id: 'what', label: 'What Is a Tie Length Calculator?' },
  { id: 'why', label: 'Why Necktie Length Matters' },
  { id: 'same', label: 'Are All Ties the Same Length?' },
  { id: 'standard', label: 'What Is Standard Tie Length?' },
  { id: 'measure-height', label: 'How to Measure Your Height' },
  { id: 'measure-collar', label: 'How to Measure Collar Size' },
  { id: 'measure-neck', label: 'How to Measure Neck Circumference' },
  { id: 'how-use', label: 'How to Use the Tie Length Calculator' },
  { id: 'fih', label: 'Four-in-Hand Knot Explained' },
  { id: 'half', label: 'Half-Windsor Knot Explained' },
  { id: 'full', label: 'Full-Windsor Knot Explained' },
  { id: 'knot-affect', label: 'How Knot Type Affects Tie Length' },
  { id: 'how-long', label: 'How Long Should a Tie Be?' },
  { id: 'tip', label: 'Where Should the Tie Tip End?' },
  { id: 'xl', label: 'Standard vs. Extra-Long Ties' },
  { id: 'tall', label: 'How to Choose a Tie for Tall Men' },
  { id: 'short', label: 'How to Choose a Tie for Shorter Men' },
  { id: 'neck-large', label: 'How to Choose a Tie for a Larger Neck' },
  { id: 'torso', label: 'How to Measure Torso Length' },
  { id: 'mistakes', label: 'Common Necktie Length Mistakes' },
  { id: 'fix-long', label: 'How to Fix a Tie That Is Too Long' },
  { id: 'fix-short', label: 'How to Fix a Tie That Is Too Short' },
  { id: 'business', label: 'Tie Length for Business Attire' },
  { id: 'formal', label: 'Tie Length for Formal Events' },
  { id: 'chart', label: 'Necktie Length Size Chart' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'tie-faq', label: 'Frequently Asked Questions' },
];

export const TIE_LENGTH_FAQS: readonly FAQItem[] = [
  {
    question: 'How long should my tie be?',
    answer:
      'After tying, the tip should generally meet the belt buckle or waistband. Retail length bands (about 145–150 cm for standard) are starting points — torso and knot change the result.',
  },
  {
    question: 'What is the standard tie length?',
    answer:
      'Many makers sell “standard” ties around 145–150 cm (about 57–59 in). Ranges vary by brand.',
  },
  {
    question: 'Are all ties the same length?',
    answer:
      'No. Retail categories include shorter (~135–142 cm), standard, extra-long (~155–160 cm), and longer bands.',
  },
  {
    question: 'How do I measure tie length?',
    answer:
      'Lay the untied necktie flat and measure tip to tip along the center. That is the retail length, not the visible front blade after tying.',
  },
  {
    question: 'How do I choose a tie for my height?',
    answer:
      'Use height as a coarse filter (this calculator’s quick mode), then confirm with collar-to-waistband if you can, and always fit-check at the buckle.',
  },
  {
    question: 'What tie length should a 5\'6" man wear?',
    answer:
      'About 168 cm height — often start with shorter or standard bands; confirm with torso and knot choice.',
  },
  {
    question: 'What tie length should a 5\'10" man wear?',
    answer:
      '5′10″ ≈ 178 cm — commonly lands in the standard 145–150 cm retail band for a Four-in-Hand.',
  },
  {
    question: 'What tie length should a 6\'0" man wear?',
    answer:
      '6′0″ ≈ 183 cm — usually standard; larger knots or long torsos may push toward extra-long.',
  },
  {
    question: 'What tie length should a 6\'2" man wear?',
    answer:
      '6′2″ ≈ 188 cm — evaluate standard vs extra-long, especially with a Full-Windsor.',
  },
  {
    question: 'What tie length should a 6\'4" man wear?',
    answer:
      '6′4″ ≈ 193 cm — extra-long is often worth trying; measurement mode helps refine.',
  },
  {
    question: 'What is an extra-long tie?',
    answer:
      'A retail category often around 155–160 cm (about 61–63 in). Some makers go longer still.',
  },
  {
    question: 'What is the difference between standard and extra-long ties?',
    answer:
      'Extra-long ties add several centimeters of fabric for taller torsos or fabric-heavy knots. Exact lengths vary by brand.',
  },
  {
    question: 'How does collar size affect tie length?',
    answer:
      'A larger neck uses more length in the collar loop. This tool applies a small heuristic bias — not a fixed brand rule.',
  },
  {
    question: 'Which tie knot uses the least fabric?',
    answer:
      'Among the three options here, Four-in-Hand is modeled as the slimmest / least fabric-consuming.',
  },
  {
    question: 'Does a Full-Windsor need a longer tie?',
    answer:
      'Often yes — it typically consumes more fabric. This calculator adds a relative heuristic allowance and may nudge toward a longer retail band.',
  },
  {
    question: 'Does a Half-Windsor affect tie length?',
    answer:
      'It sits between Four-in-Hand and Full-Windsor in fabric use. Many average-height wearers still use a standard tie.',
  },
  {
    question: 'How do I know if my tie is too short?',
    answer:
      'If the tip sits clearly above the belt buckle after a normal knot, the tie (or knot choice) is likely too short.',
  },
  {
    question: 'How do I know if my tie is too long?',
    answer:
      'If the tip hangs well below the belt or covers the buckle entirely with excess blade, it is too long for that knot and starting position.',
  },
  {
    question: 'Should a tie touch the belt buckle?',
    answer:
      'Aim for the tip to meet the top or middle of the buckle for classic business/formal looks. Preference varies slightly.',
  },
  {
    question: 'Should the tip go below the belt?',
    answer:
      'Generally no for classic dress. A tip far below the belt usually reads as too long.',
  },
  {
    question: 'Can I wear a standard tie if I am tall?',
    answer:
      'Sometimes, with a slim knot and careful starting position — but many taller wearers prefer extra-long for Full-Windsor knots.',
  },
  {
    question: 'How do I measure my neck size?',
    answer:
      'Wrap a soft tape around the base of the neck where a collar sits; keep one finger of ease if you prefer a comfortable shirt collar.',
  },
  {
    question: 'How should a tie fit with a suit?',
    answer:
      'Keep the tip at the buckle, knot snug to the collar, and blade centered. Match tie width roughly to lapel width for a balanced look.',
  },
  {
    question: 'What tie length is best for business wear?',
    answer:
      'Business attire usually favors a clean tip-at-buckle finish with Four-in-Hand or Half-Windsor on a standard or fitting extra-long tie.',
  },
  {
    question: 'How do I adjust tie length when tying it?',
    answer:
      'Start with more of the wide blade in front if the tip sits high; start with less if it sits low. Practice once, then remember your start position.',
  },
  {
    question: 'Why does my tie become shorter with a Windsor knot?',
    answer:
      'Larger knots wrap more fabric into the knot, so less length remains for the front blade.',
  },
  {
    question: 'Is tie width related to tie length?',
    answer:
      'Width is mostly style. Slightly thicker/wider fabric can nudge knot bulk; this tool’s optional width field is a small heuristic only.',
  },
  {
    question: 'How long is a 58-inch tie in centimeters?',
    answer: '58 in = 147.32 cm (exactly 58 × 2.54).',
  },
  {
    question: 'How long is a 62-inch tie in centimeters?',
    answer: '62 in = 157.48 cm (exactly 62 × 2.54).',
  },
  {
    question: 'How can I improve tie fit without buying a new tie?',
    answer:
      'Change knot style, adjust the starting blade split, or use a dimple/tightening technique. If you remain far from the buckle, change retail length category.',
  },
];

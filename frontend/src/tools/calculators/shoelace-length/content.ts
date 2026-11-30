import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SHOELACE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Shoelace Length Calculator' },
  { id: 'what', label: 'What Is a Shoelace Length Calculator?' },
  { id: 'how-work', label: 'How Does a Shoelace Length Calculator Work?' },
  { id: 'how-long', label: 'How Long Should Shoelaces Be?' },
  { id: 'measure', label: 'How to Measure Shoelace Length' },
  { id: 'pairs', label: 'What Are Eyelet Pairs?' },
  { id: 'pairs-affect', label: 'How Eyelet Pairs Affect Shoelace Length' },
  { id: 'spacing', label: 'Horizontal and Vertical Eyelet Spacing' },
  { id: 'formula', label: 'Shoelace Length Formula' },
  { id: 'calculate', label: 'How to Calculate Shoelace Length' },
  { id: 'criss', label: 'Basic Criss-Cross Lacing' },
  { id: 'bar', label: 'Straight Bar Lacing' },
  { id: 'ladder', label: 'Ladder Lacing' },
  { id: 'over', label: 'Over-Under Lacing' },
  { id: 'pattern-affect', label: 'How Lacing Patterns Affect Shoelace Length' },
  { id: 'without-remove', label: 'How to Measure Shoelaces Without Removing Them' },
  { id: 'replacement', label: 'How to Measure Replacement Shoelaces' },
  { id: 'sneakers', label: 'Shoelace Length for Sneakers' },
  { id: 'running', label: 'Shoelace Length for Running Shoes' },
  { id: 'boots', label: 'Shoelace Length for Boots' },
  { id: 'dress', label: 'Shoelace Length for Dress Shoes' },
  { id: 'hiking', label: 'Shoelace Length for Hiking Boots' },
  { id: 'chart', label: 'Standard Shoelace Length Chart' },
  { id: 'by-pairs', label: 'Shoelace Length by Number of Eyelet Pairs' },
  { id: 'bow', label: 'How Much Extra Lace Is Needed for a Bow?' },
  { id: 'too-short', label: 'What Happens If Shoelaces Are Too Short?' },
  { id: 'too-long', label: 'What Happens If Shoelaces Are Too Long?' },
  { id: 'choose', label: 'How to Choose the Right Shoelace Length' },
  { id: 'mistakes', label: 'Common Shoelace Measurement Mistakes' },
  { id: 'convert', label: 'Shoelace Length Conversion: Inches to Centimeters' },
  { id: 'tips', label: 'Tips for Accurate Shoelace Measurements' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'shoelace-faq', label: 'Frequently Asked Questions' },
];

export const SHOELACE_FAQS: readonly FAQItem[] = [
  {
    question: 'How long should my shoelaces be?',
    answer:
      'It depends on eyelet pairs, spacing, pattern, and free-end preference. This tool estimates path length then recommends the next standard retail length (e.g. 90 cm).',
  },
  {
    question: 'How do I calculate shoelace length?',
    answer:
      'Compute the geometric lacing path for your pattern, add the combined free-end allowance F, then round up to a standard lace.',
  },
  {
    question: 'How do I measure shoelaces?',
    answer:
      'Remove a lace and measure tip-to-tip, or measure H and V on the shoe and estimate with this calculator.',
  },
  {
    question: 'What shoelace length do I need for 4 eyelet pairs?',
    answer:
      'Often about 75–90 cm for casual shoes with typical spacing; run the calculator with your H, V, and pattern for a tighter estimate.',
  },
  {
    question: 'What shoelace length do I need for 5 eyelet pairs?',
    answer:
      'Commonly near 90–100 cm for sneakers; confirm with spacing and free-end allowance.',
  },
  {
    question: 'What shoelace length do I need for 6 eyelet pairs?',
    answer:
      'Default example (H=5 cm, V=2 cm, criss-cross, F=30 cm) ≈ 88.85 cm → recommend 90 cm.',
  },
  {
    question: 'What shoelace length do I need for 7 eyelet pairs?',
    answer:
      'Often 100–120 cm depending on spacing and pattern; high-tops trend longer.',
  },
  {
    question: 'What shoelace length do I need for 8 eyelet pairs?',
    answer:
      'Frequently 120–140 cm for high-tops and light boots — measure H/V rather than guessing.',
  },
  {
    question: 'What shoelace length do I need for 10 eyelet pairs?',
    answer:
      'Tall boots may need 160–200+ cm; ladder/straight-bar paths can differ from criss-cross.',
  },
  {
    question: 'How long are standard sneaker laces?',
    answer:
      'Many low sneakers use 90–120 cm; count pairs and measure spacing for a better fit.',
  },
  {
    question: 'How long should boot laces be?',
    answer:
      'Boots with 7–10+ pairs often need 140–200 cm. Use vertical spacing carefully — rows can be tall.',
  },
  {
    question: 'How long should dress shoe laces be?',
    answer:
      'Dress shoes with 3–5 pairs often use 60–90 cm, especially with straight-bar lacing.',
  },
  {
    question: 'What is the difference between eyelets and eyelet pairs?',
    answer:
      'An eyelet is one hole. A pair is one left + one right at the same row. 6 pairs = 12 eyelets.',
  },
  {
    question: 'Does the lacing pattern affect shoelace length?',
    answer:
      'Yes. Criss-cross uses diagonals; straight-bar uses horizontals plus fewer verticals; ladder uses horizontals plus both-side verticals.',
  },
  {
    question: 'Do straight bar laces need more length?',
    answer:
      'Not always. With the same H/V, straight-bar (N·H+(N−1)·V) can be shorter or longer than criss-cross depending on numbers.',
  },
  {
    question: 'Do ladder laces need more length?',
    answer:
      'Ladder (N·H+2(N−1)·V) usually needs more than straight-bar because both columns have vertical runs.',
  },
  {
    question: 'How much lace should be left for tying?',
    answer:
      'This tool’s free-end field is the combined allowance for both ends (default 30 cm). Increase for large bows.',
  },
  {
    question: 'How do I measure shoelace length without removing the laces?',
    answer:
      'Measure eyelet spacing H and V, count pairs, pick your pattern, and estimate — then buy a standard length ≥ the result.',
  },
  {
    question: 'Can I use longer shoelaces than recommended?',
    answer:
      'Yes, but excess length can snag. Prefer the smallest standard length that still ties comfortably.',
  },
  {
    question: 'What happens if my shoelaces are too short?',
    answer:
      'You may not reach the top eyelets or tie a secure bow. Choose the next longer standard size.',
  },
  {
    question: 'How do I shorten shoelaces?',
    answer:
      'Re-lace skipping a pair, use a different pattern, or replace with a shorter standard length — cutting tips requires new aglets.',
  },
  {
    question: 'What length is a 90 cm shoelace in inches?',
    answer: '90 cm ≈ 35.43 in (900 / 25.4).',
  },
  {
    question: 'What length is a 120 cm shoelace in inches?',
    answer: '120 cm ≈ 47.24 in.',
  },
  {
    question: 'How do I convert inches to centimeters?',
    answer: 'Multiply inches by 2.54 (since 1 in = 25.4 mm).',
  },
  {
    question: 'Are running shoe laces different from boot laces?',
    answer:
      'Often shorter and flatter for runners; boots need longer, tougher laces for more pairs and taller spacing.',
  },
  {
    question: 'How do I choose replacement shoelaces?',
    answer:
      'Match tip style and width preference, then size length from pairs + spacing (or an old lace tip-to-tip).',
  },
  {
    question: 'What is criss-cross lacing?',
    answer:
      'Alternating diagonals between columns. Omega model: L_path = H + 2(N−1)√(H²+V²).',
  },
  {
    question: 'What is straight bar lacing?',
    answer:
      'Visible horizontal bars with alternating hidden verticals. Omega model: L_path = N·H + (N−1)·V.',
  },
  {
    question: 'What is ladder lacing?',
    answer:
      'Horizontal rungs plus verticals on both sides. Omega model: L_path = N·H + 2(N−1)·V.',
  },
  {
    question: 'How accurate is a shoelace length calculator?',
    answer:
      'It is a geometric estimate. Real shoes add wraps, thickness, and knot bulk — buy the next standard length up when unsure.',
  },
];

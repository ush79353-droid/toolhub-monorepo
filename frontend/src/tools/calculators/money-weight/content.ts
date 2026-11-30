import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MONEY_WEIGHT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Money Weight Calculator?' },
  { id: 'how-much', label: 'How Much Does Money Weigh?' },
  { id: 'dollar-bill', label: 'How Much Does a Dollar Bill Weigh?' },
  { id: 'hundred-bill', label: 'How Much Does a $100 Bill Weigh?' },
  { id: 'thousand', label: 'How Much Does $1,000 Weigh?' },
  { id: 'ten-thousand', label: 'How Much Does $10,000 Weigh?' },
  { id: 'million', label: 'How Much Does $1 Million Weigh?' },
  { id: 'billion', label: 'How Much Does $1 Billion Weigh?' },
  { id: 'penny', label: 'How Much Does a Penny Weigh?' },
  { id: 'nickel', label: 'How Much Does a Nickel Weigh?' },
  { id: 'dime', label: 'How Much Does a Dime Weigh?' },
  { id: 'quarter', label: 'How Much Does a Quarter Weigh?' },
  { id: 'half', label: 'How Much Does a Half Dollar Weigh?' },
  { id: 'dollar-coin', label: 'How Much Does a Dollar Coin Weigh?' },
  { id: 'coin-calc', label: 'How to Calculate Coin Weight' },
  { id: 'bill-calc', label: 'How to Calculate Banknote Weight' },
  { id: 'mixed', label: 'How to Calculate Mixed Currency Weight' },
  { id: 'kg-bills', label: 'How Many Bills Make One Kilogram?' },
  { id: 'lb-hundreds', label: 'How Many $100 Bills Make One Pound?' },
  { id: 'value-from-wt', label: 'Money Value from Weight' },
  { id: 'denoms-affect', label: 'How Denominations Affect Weight' },
  { id: 'coin-vs-bill', label: 'Coin Weight vs. Banknote Weight' },
  { id: 'historical', label: 'Why Historical Coin Weights Differ' },
  { id: 'penny-types', label: 'Modern vs. Older US Pennies' },
  { id: 'condition', label: 'How Banknote Condition Affects Weight' },
  { id: 'formulas', label: 'Money Weight Conversion Formulas' },
  { id: 'examples', label: 'Money Weight Calculation Examples' },
  { id: 'how-to-use', label: 'How to Use This Calculator' },
  { id: 'mistakes', label: 'Common Mistakes' },
  { id: 'limits', label: 'Limitations of Weight-Based Estimates' },
  { id: 'mw-faq', label: 'Frequently Asked Questions' },
];

export const MONEY_WEIGHT_FAQS: readonly FAQItem[] = [
  {
    question: 'How much does a dollar bill weigh?',
    answer:
      'A modern US $1 Federal Reserve note is about 1 gram. Wear and moisture can change that slightly, so treat bill weight as approximate.',
  },
  {
    question: 'How much does a $100 bill weigh?',
    answer:
      'About the same as other modern notes—roughly 1 gram—so 100 × $100 bills weigh about 100 g while totaling $10,000.',
  },
  {
    question: 'How much does a $20 bill weigh?',
    answer:
      'Approximately 1 gram per note. Fifty $20 bills ($1,000) weigh about 50 g under that assumption.',
  },
  {
    question: 'How much does a penny weigh?',
    answer:
      'A modern zinc-core cent is 2.500 g per US Mint specs. Older copper cents (pre-1982 composition) are 3.110 g.',
  },
  {
    question: 'How much does a nickel weigh?',
    answer: '5.000 grams per US Mint circulating specification.',
  },
  {
    question: 'How much does a dime weigh?',
    answer: '2.268 grams per US Mint circulating specification.',
  },
  {
    question: 'How much does a quarter weigh?',
    answer: '5.670 grams per US Mint circulating specification.',
  },
  {
    question: 'How much does a half dollar weigh?',
    answer: '11.340 grams per US Mint circulating specification.',
  },
  {
    question: 'How much does a dollar coin weigh?',
    answer:
      'Modern circulating dollar coins (e.g. Sacagawea/Presidential style) are specified at 8.100 grams.',
  },
  {
    question: 'How much does $1,000 weigh in cash?',
    answer:
      'In $20 bills: 50 notes ≈ 50 g. In $100 bills: 10 notes ≈ 10 g. In $1 bills: 1,000 notes ≈ 1 kg.',
  },
  {
    question: 'How much does $10,000 weigh?',
    answer:
      'In $100 bills: 100 notes ≈ 100 g. In $1 bills: 10,000 notes ≈ 10 kg.',
  },
  {
    question: 'How much does $100,000 weigh?',
    answer: 'In $100 bills: 1,000 notes ≈ 1 kg (about 2.20 lb).',
  },
  {
    question: 'How much does $1 million weigh?',
    answer:
      'In $100 bills: 10,000 notes ≈ 10 kg (about 22.05 lb) using ~1 g per note.',
  },
  {
    question: 'How much does $1 billion weigh?',
    answer:
      'In $100 bills: 10,000,000 notes ≈ 10,000 kg (10 metric tonnes) under the 1 g/note estimate.',
  },
  {
    question: 'How many dollar bills weigh one kilogram?',
    answer: 'About 1,000 modern notes if each weighs approximately 1 gram.',
  },
  {
    question: 'How many $100 bills weigh one pound?',
    answer:
      'One pound is 453.59237 g, so roughly 454 notes at ~1 g each (about $45,400 face value).',
  },
  {
    question: 'How do I calculate coin weight?',
    answer:
      'Multiply each coin’s quantity by its Mint mass, then sum. Example: 100 zinc pennies × 2.5 g = 250 g.',
  },
  {
    question: 'How do I calculate the weight of money?',
    answer:
      'Sum coin weights from official masses plus banknote weight ≈ notes × 1 g, or convert a cash amount into pieces of one denomination first.',
  },
  {
    question: 'Can I estimate money value from weight?',
    answer:
      'Yes as a rough estimate if you assume a single denomination and condition. Weight alone cannot authenticate cash or prove exact value.',
  },
  {
    question: 'Do all dollar bills weigh the same?',
    answer:
      'Modern denominations use the same approximate note mass; age, soil, and moisture still cause variation.',
  },
  {
    question: 'Do older pennies weigh more?',
    answer:
      'Yes—pre-1982 copper alloy cents are 3.110 g versus 2.500 g for modern zinc cents.',
  },
  {
    question: 'Are all US coins the same weight?',
    answer:
      'No. Each denomination has its own specification (nickel 5 g, dime 2.268 g, quarter 5.67 g, and so on).',
  },
  {
    question: 'How many quarters make one pound?',
    answer:
      'About 453.59237 ÷ 5.67 ≈ 80 quarters (exact count depends on rounding and wear).',
  },
  {
    question: 'How can I calculate mixed coins and bills?',
    answer:
      'Enter each quantity in denomination mode. The calculator sums values and weights separately for coins and banknotes, then totals them.',
  },
  {
    question: 'Why is money weight an estimate?',
    answer:
      'Coin specs are for designated issues; banknotes are approximate; wear, dirt, and moisture change mass. Weight is not a cash authenticity test.',
  },
];

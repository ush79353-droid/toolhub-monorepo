import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const APPLIANCE_DEP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Appliance Depreciation Calculator' },
  { id: 'what-dep', label: 'What Is Appliance Depreciation?' },
  { id: 'what-calc', label: 'What Is an Appliance Depreciation Calculator?' },
  { id: 'how-work', label: 'How Does Appliance Depreciation Work?' },
  { id: 'how-calc', label: 'How to Calculate Appliance Depreciation' },
  { id: 'formula', label: 'Appliance Depreciation Formula' },
  { id: 'declining', label: 'Declining-Balance Depreciation Explained' },
  { id: 'straight', label: 'Straight-Line Depreciation Explained' },
  { id: 'acv', label: 'What Is Actual Cash Value?' },
  { id: 'acv-vs', label: 'Actual Cash Value vs. Replacement Cost' },
  { id: 'purchase', label: 'Purchase Price vs. Current Replacement Cost' },
  { id: 'age', label: 'How Appliance Age Affects Value' },
  { id: 'rate-chart', label: 'Appliance Depreciation Rate Chart' },
  { id: 'life-chart', label: 'Appliance Useful Life Chart' },
  { id: 'fridge', label: 'Refrigerator Depreciation' },
  { id: 'washer', label: 'Washing Machine Depreciation' },
  { id: 'dishwasher', label: 'Dishwasher Depreciation' },
  { id: 'ac', label: 'Air Conditioner Depreciation' },
  { id: 'tv', label: 'Television Depreciation' },
  { id: 'microwave', label: 'Microwave Depreciation' },
  { id: 'resale', label: 'Appliance Resale Value' },
  { id: 'condition', label: 'How Appliance Condition Affects Value' },
  { id: 'insurance', label: 'Appliance Depreciation for Insurance' },
  { id: 'estimate', label: "How to Estimate an Appliance's Current Value" },
  { id: 'examples', label: 'Worked Calculation Examples' },
  { id: 'mistakes', label: 'Common Appliance Depreciation Mistakes' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'ad-faq', label: 'Frequently Asked Questions' },
];

export const APPLIANCE_DEP_FAQS: readonly FAQItem[] = [
  {
    question: 'How do you calculate appliance depreciation?',
    answer:
      'Pick a method. Declining balance: V = C(1−r)^t. Straight line: V = max(S, C − ((C−S)/L)·t). This tool estimates remaining value from cost, age, and rate or life.',
  },
  {
    question: 'What is appliance depreciation?',
    answer:
      'The estimated decline in value as an appliance ages under stated assumptions — for planning, not an official appraisal.',
  },
  {
    question: 'How much does an appliance depreciate each year?',
    answer:
      'It depends on method and rate. An illustrative 10% declining-balance rate retains 90% of the prior year’s value each year — not a fixed dollar amount.',
  },
  {
    question: 'What is actual cash value?',
    answer:
      'In insurance, ACV often means replacement cost minus depreciation under policy rules. This calculator’s “estimated ACV” is a model output only.',
  },
  {
    question: 'What is replacement cost?',
    answer:
      'The cost to buy a comparable new appliance today — the starting C in many of this tool’s examples.',
  },
  {
    question: 'What is the difference between ACV and replacement cost?',
    answer:
      'Replacement cost is new-for-old pricing. Estimated ACV here applies depreciation assumptions to that (or another) starting value.',
  },
  {
    question: 'How do you calculate appliance ACV?',
    answer:
      'Insurers use policy formulas. Here: enter replacement cost, age, and rate/method to get an approximate depreciated value — not a claim settlement.',
  },
  {
    question: 'What is the depreciation formula?',
    answer:
      'Declining balance V = C(1−r)^t. Straight line annual depreciation (C−S)/L with V floored at residual S.',
  },
  {
    question: 'How do you calculate declining-balance depreciation?',
    answer:
      'Multiply cost by (1−r) raised to age in years. Example: $1,000 at 10% for 4 years → $656.10.',
  },
  {
    question: 'What is straight-line depreciation?',
    answer:
      'Equal annual write-downs of (C−S)/L. After t years, V = max(S, C − annual·t). Example: $1,000, S=$100, L=10, t=4 → $640.',
  },
  {
    question: 'How much does a refrigerator depreciate?',
    answer:
      'This tool’s illustrative default is 10%/year declining with ~10-year useful life — markets and condition vary widely.',
  },
  {
    question: 'How quickly does a washing machine lose value?',
    answer:
      'Illustrative default here is also 10%/year declining. Used-market prices can fall faster or slower.',
  },
  {
    question: 'What is the useful life of a dishwasher?',
    answer:
      'This calculator’s illustrative default is 8 years with a 12% declining rate — not a manufacturer warranty.',
  },
  {
    question: 'How long does an electric oven last?',
    answer:
      'Illustrative useful life default: 12 years at 8% declining — actual service life depends on use and care.',
  },
  {
    question: 'How does appliance age affect resale value?',
    answer:
      'Older units usually command less under both declining and straight-line models; condition and features still matter in real sales.',
  },
  {
    question: 'Can an appliance depreciate to zero?',
    answer:
      'Under declining balance with residual 0 and enough time/rate, value can approach or hit zero. Straight line stops at residual S.',
  },
  {
    question: 'What is residual value?',
    answer:
      'A floor (salvage) you set so modeled value does not fall below that amount.',
  },
  {
    question: 'Does maintenance affect appliance value?',
    answer:
      'In the real world, yes. This model does not auto-adjust for maintenance — use condition notes qualitatively.',
  },
  {
    question: 'How do insurance companies calculate appliance depreciation?',
    answer:
      'Policies and adjusters differ by jurisdiction and coverage. Do not treat this calculator as the insurer’s method.',
  },
  {
    question: 'Is appliance depreciation tax deductible?',
    answer:
      'Personal household appliances are usually not depreciated for personal tax the way business assets are. Ask a tax professional for your situation.',
  },
  {
    question: 'Is appliance depreciation the same as resale value?',
    answer:
      'No. Modeled book/ACV-style estimates can diverge from what a buyer will actually pay.',
  },
  {
    question: 'How do I value a used refrigerator?',
    answer:
      'Start with replacement cost and age in this tool, then compare local listings and condition — use the result as a range, not a quote.',
  },
  {
    question: 'What is the current value of a five-year-old appliance?',
    answer:
      'At 10% declining from $1,000: 1000×0.9⁵ ≈ $590.49. Change cost/rate/method for your case.',
  },
  {
    question: 'Why are depreciation rates different?',
    answer:
      'Category, tech change, wear patterns, and illustrative table choices differ. Always override rates when you have better data.',
  },
  {
    question: 'Can I use custom depreciation rates?',
    answer: 'Yes — edit the annual rate field; defaults are only starting points.',
  },
  {
    question: 'How do I calculate depreciation for partial years?',
    answer:
      'Enter fractional years or months (24 months = 2 years). Declining balance uses continuous exponents on t.',
  },
  {
    question: 'Does inflation affect replacement cost?',
    answer:
      'Yes in reality — enter today’s replacement cost if you want a current-dollar starting point. This tool does not inflate automatically.',
  },
  {
    question: 'What happens when an appliance exceeds its useful life?',
    answer:
      'Straight line floors at residual. Declining balance continues with (1−r)^t unless you set a residual floor.',
  },
  {
    question: 'Is appliance depreciation calculated monthly or annually?',
    answer:
      'Formulas use age in years (months convert as age/12). The schedule table shows yearly steps for readability.',
  },
  {
    question: 'Can this calculator determine my insurance payout?',
    answer:
      'No. It cannot determine what an insurer must pay. Use it only for education and rough planning.',
  },
];

import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LOST_SOCKS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Lost Socks Calculator' },
  { id: 'what', label: 'What Is a Lost Socks Calculator?' },
  { id: 'how', label: 'How Does the Lost Socks Calculator Work?' },
  { id: 'use', label: 'How to Use the Lost Socks Calculator' },
  { id: 'sli', label: 'What Is the Sock Loss Index?' },
  { id: 'equation', label: 'The Sock Loss Equation Explained' },
  { id: 'calc-sli', label: 'How to Calculate Your Sock Loss Index' },
  { id: 'prob', label: 'What Is the Probability of Losing a Sock?' },
  { id: 'how-many', label: 'How Many Socks Do People Lose?' },
  { id: 'week', label: 'How to Estimate Socks Lost per Week' },
  { id: 'month', label: 'How to Calculate Socks Lost per Month' },
  { id: 'year', label: 'How to Calculate Socks Lost per Year' },
  { id: 'factors', label: 'What Factors Affect Sock Loss?' },
  { id: 'household', label: 'Does Household Size Affect Lost Socks?' },
  { id: 'frequency', label: 'Does Laundry Frequency Affect Sock Loss?' },
  { id: 'sorting', label: 'Does Sorting Laundry Reduce Missing Socks?' },
  { id: 'precautions', label: 'How Do Laundry Precautions Affect Sock Loss?' },
  { id: 'why', label: 'Why Do Socks Disappear in the Laundry?' },
  { id: 'where', label: 'Where Do Missing Socks Go?' },
  { id: 'washer', label: 'Can Socks Get Stuck in a Washing Machine?' },
  { id: 'dryer', label: 'Can Socks Get Lost in a Dryer?' },
  { id: 'find', label: 'How to Find Missing Socks' },
  { id: 'prevent', label: 'How to Prevent Socks From Disappearing' },
  { id: 'reduce', label: 'How to Reduce Your Sock Loss Index' },
  { id: 'mesh', label: 'Using Mesh Laundry Bags for Socks' },
  { id: 'sort-eff', label: 'How to Sort Socks More Efficiently' },
  { id: 'pairs', label: 'How to Keep Matching Socks Together' },
  { id: 'family', label: 'How to Organize Socks for a Large Family' },
  { id: 'cost', label: 'The Cost of Replacing Lost Socks' },
  { id: 'annual-cost', label: 'How to Calculate Annual Sock Replacement Costs' },
  { id: 'money', label: 'How Much Money Do Lost Socks Cost?' },
  { id: 'org-tips', label: 'Practical Laundry Organization Tips' },
  { id: 'mistakes', label: 'Common Laundry Mistakes That Cause Missing Socks' },
  { id: 'accurate', label: 'Is the Sock Loss Index Scientifically Accurate?' },
  { id: 'assumptions', label: "Understanding the Calculator's Assumptions" },
  { id: 'limits', label: 'Limitations of Sock Loss Predictions' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'lost-socks-faq', label: 'Frequently Asked Questions' },
];

export const LOST_SOCKS_FAQS: readonly FAQItem[] = [
  {
    question: 'Why do socks disappear in the washing machine?',
    answer:
      'They can slip into sleeves, stick to larger garments, or lodge near drum seals. This tool models risk heuristically — it does not diagnose a machine.',
  },
  {
    question: 'Where do missing socks go?',
    answer:
      'Common places: inside other clothes, under appliances, behind laundry baskets, or mismatched into another load. The calculator estimates volume of losses, not locations.',
  },
  {
    question: 'What is a Sock Loss Index?',
    answer:
      'Here, the Omega estimated Sock Loss Index is 100 × modeled loss probability per sock per wash — a 0–100 scale for lighthearted comparison.',
  },
  {
    question: 'How do I calculate my Sock Loss Index?',
    answer:
      'Enter household habits; the tool computes p = clamp(p₀·Fp·Fw·Fa·Fl, 0, 1) then SLI = 100p using documented Omega factors.',
  },
  {
    question: 'How accurate is a lost socks calculator?',
    answer:
      'It is an educational estimate with transparent assumptions, not a validated scientific forecast of laundry outcomes.',
  },
  {
    question: 'How many socks does an average person lose?',
    answer:
      'There is no single proven average. Use your socks-washed volume and the modeled probability to estimate expected losses.',
  },
  {
    question: 'How many socks can a household lose per year?',
    answer:
      'Expected annual loss ≈ weekly socks washed × p × 52. Actual counts vary; expected values can be fractional.',
  },
  {
    question: 'What is the chance of losing a sock?',
    answer:
      'Displayed as 100p percent per wash for an individual sock under the Omega model.',
  },
  {
    question: 'How do I calculate the probability of losing socks?',
    answer:
      'Single-sock chance uses p. Chance of at least one loss over n socks is 1−(1−p)^n if events are treated as independent.',
  },
  {
    question: 'Does washing more often increase sock loss?',
    answer:
      'More washes and more socks processed raise expected losses even if p stays similar, because exposure increases.',
  },
  {
    question: 'Does household size affect missing socks?',
    answer:
      'Larger households usually wash more socks, which increases expected losses; the model also offers organization tips for 3+ people.',
  },
  {
    question: 'Can sorting laundry prevent sock loss?',
    answer:
      'Careful sorting and pairing often reduce mishandling. Precaution levels in this tool lower the modeled factor Fp.',
  },
  {
    question: 'Do mesh laundry bags prevent missing socks?',
    answer:
      'Bags keep small items together and are a practical tip when precautions are low — not a guarantee of zero loss.',
  },
  {
    question: 'Can socks get trapped inside washing machines?',
    answer:
      'Sometimes near seals or under garments. Check accessible areas only; never open moving or hazardous parts.',
  },
  {
    question: 'Can socks get stuck in a dryer?',
    answer:
      'They may cling to other items or lodge in accessible lint areas. Follow appliance instructions for safe inspection.',
  },
  {
    question: 'Where should I look for missing socks?',
    answer:
      'Check inside sleeves and sheets, laundry baskets, under furniture near laundry zones, and the washer drum after loads.',
  },
  {
    question: 'How do I stop losing socks?',
    answer:
      'Pair before washing, use mesh bags, count in/out, and check machines after loads — tips the calculator personalizes.',
  },
  {
    question: 'Should I wash socks separately?',
    answer:
      'A dedicated sock bag or load can reduce mixing with large items; it is optional and depends on household routine.',
  },
  {
    question: 'How do I organize socks before washing?',
    answer:
      'Match pairs or clip them, then place in a mesh bag. Label baskets if you run many wash types.',
  },
  {
    question: 'How do I keep pairs of socks together?',
    answer:
      'Clip, fold, or bag pairs; store matched pairs after drying before they enter mixed drawers.',
  },
  {
    question: 'How much money do lost socks cost?',
    answer:
      'Enable Money Lost on Socks: annual cost ≈ expected annual lost socks × (pair price ÷ socks per pair), adjusted for replacement strategy.',
  },
  {
    question: 'How do I calculate sock replacement costs?',
    answer:
      'CostPerSock = PairPrice / SocksPerPair; multiply by expected losses for the period. Pair-replacement may double spend per lost sock.',
  },
  {
    question: 'How much does losing one sock cost?',
    answer:
      'At least CostPerSock; if you replace the whole pair, closer to a full pair price.',
  },
  {
    question: 'How do I estimate annual sock losses?',
    answer:
      'ExpectedWeeklyLoss × 52, using weekly socks washed and modeled p.',
  },
  {
    question: 'Can a washing machine actually swallow socks?',
    answer:
      'Socks can lodge in accessible gaps; “swallow” stories are often trapped items, not mysterious consumption.',
  },
  {
    question: 'Why do socks get stuck inside clothes?',
    answer:
      'Static cling and open sleeves/pants can trap small items during tumbling.',
  },
  {
    question: 'Does laundry load size affect missing socks?',
    answer:
      'In this model, more socks per week raise the load-size factor Fl modestly and increase expected losses via volume.',
  },
  {
    question: 'Should socks be placed inside mesh bags?',
    answer:
      'Yes if you want a simple precaution that keeps socks together through wash and dry.',
  },
  {
    question: 'Does folding socks together help prevent losses?',
    answer:
      'Folding or clipping helps storage; for the wash, bags or clips that survive the cycle work better.',
  },
  {
    question: 'What should I do with unmatched socks?',
    answer:
      'Keep a waiting bin for a few cycles, then repurpose, recycle if local rules allow, or buy replacements.',
  },
  {
    question: 'Can missing socks be recycled?',
    answer:
      'Textile recycling options vary by region — check local programs for clean cotton or blends.',
  },
  {
    question: 'How do I find a lost sock in my laundry?',
    answer:
      'Retrace the last load: basket, drum, dryer, and insides of large garments from that cycle.',
  },
  {
    question: 'Are all socks equally likely to disappear?',
    answer:
      'Smaller or darker socks may be harder to spot; this model treats socks as identical for simplicity.',
  },
  {
    question: 'Is the Sock Loss Index based on scientific research?',
    answer:
      'No. Omega’s index is a documented heuristic for education and humor, not peer-reviewed laundry science.',
  },
  {
    question: 'Can laundry habits predict missing socks?',
    answer:
      'Habits affect risk in practice; this tool maps habits to assumed factors, not proven causal coefficients.',
  },
  {
    question: 'How can families reduce missing socks?',
    answer:
      'Per-person bags, labeled baskets, and consistent pairing after drying scale well for larger households.',
  },
  {
    question: 'How often should I check the washing machine for socks?',
    answer:
      'After each load is a practical habit — a quick drum and seal check without opening hazardous parts.',
  },
  {
    question: 'Why do small socks disappear more easily?',
    answer:
      'They hide in folds and gaps more readily; mesh bags help keep them contained.',
  },
  {
    question: 'Can I estimate missing socks without knowing the exact count?',
    answer:
      'Yes — use household size × socks per person per day × 7, then adjust if you know your real laundry volume.',
  },
  {
    question: 'How do I reduce the cost of replacing socks?',
    answer:
      'Lower losses with precautions, buy durable multipacks, and replace individuals when possible instead of full pairs.',
  },
];

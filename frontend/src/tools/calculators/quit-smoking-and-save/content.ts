import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const QUIT_SMOKING_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'What Is a Quit Smoking and Save Calculator?' },
  { id: 'how-much', label: 'How Much Does Smoking Cost?' },
  { id: 'how-calc', label: 'How to Calculate Cigarette Expenses' },
  { id: 'pack', label: 'How Many Cigarettes Are in a Pack?' },
  { id: 'packs-month', label: 'How to Calculate Packs Smoked Per Month' },
  { id: 'daily', label: 'Daily Smoking Cost Formula' },
  { id: 'weekly', label: 'Weekly and Monthly Smoking Expenses' },
  { id: 'annual', label: 'Annual Cigarette Expenses' },
  { id: 'save', label: 'How Much Can You Save by Quitting?' },
  { id: 'long-term', label: 'How Quitting Can Affect Long-Term Finances' },
  { id: '10y', label: 'Smoking Cost Over 10 Years' },
  { id: '20y', label: 'Smoking Cost Over 20 Years' },
  { id: '30y', label: 'Smoking Cost Over 30 Years' },
  { id: 'invest', label: 'How Investment Growth Works' },
  { id: 'compound', label: 'Compound Growth and Regular Contributions' },
  { id: 'price', label: 'How Cigarette Price Increases Affect Expenses' },
  { id: 'inflation', label: 'Nominal vs Inflation-Adjusted Savings' },
  { id: 'how-to-use', label: 'How to Use the Calculator' },
  { id: 'example', label: 'A Practical Savings Example' },
  { id: 'goals', label: 'Setting Financial Goals After Quitting' },
  { id: 'health', label: 'Health Benefits of Quitting Smoking' },
  { id: 'tips', label: 'Tips for Quitting Smoking' },
  { id: 'resources', label: 'Helpful Smoking Cessation Resources' },
  { id: 'mistakes', label: 'Common Mistakes in Savings Projections' },
  { id: 'limits', label: 'Limitations of the Calculator' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'qs-faq', label: 'Frequently Asked Questions' },
];

export const QUIT_SMOKING_FAQS: readonly FAQItem[] = [
  {
    question: 'How much money can I save by quitting smoking?',
    answer:
      'Multiply your daily smoking cost by the number of smoke-free days. Example: $10/day × 365.2425 ≈ $3,652.43/year before any investing.',
  },
  {
    question: 'How much does smoking one pack a day cost?',
    answer:
      'About one times the pack price per day when pack size matches cigarettes smoked. At $10/pack that is roughly $70/week and ≈ $3,652/year.',
  },
  {
    question: 'How much does smoking cost per month?',
    answer:
      'Monthly ≈ daily cost × (365.2425 / 12). A $10 daily habit is about $304.37/month under that calendar assumption.',
  },
  {
    question: 'How much does smoking cost per year?',
    answer:
      'Annual = daily cost × 365.2425. This calculator uses the average Gregorian year length.',
  },
  {
    question: 'How much can I save in five years?',
    answer:
      'Without price increases or investing: daily cost × 5 × 365.2425. Optional price-increase and investment settings change the projection.',
  },
  {
    question: 'How much can I save in ten years?',
    answer:
      'Scale the same way for ten years, or enable the horizon selector and read the milestone table.',
  },
  {
    question: 'How much can I save in thirty years?',
    answer:
      'Long horizons amplify price-increase and investment assumptions—treat them as scenarios, not forecasts.',
  },
  {
    question: 'How many cigarettes are in a pack?',
    answer:
      'Often 20, but packs vary. Enter your actual pack size for accurate pack and cost math.',
  },
  {
    question: 'How do I calculate the cost of smoking?',
    answer:
      'Daily cost = (cigarettes per day ÷ pack size) × pack price. Scale by 7, average month length, or 365.2425 for longer periods.',
  },
  {
    question: 'How do cigarette price increases affect savings?',
    answer:
      'An annual price-increase assumption raises projected continue-smoking spend over time, increasing modeled avoided expenditure.',
  },
  {
    question: 'Can I invest the money I save by quitting?',
    answer:
      'You can model redirecting a percentage of avoided spend into a hypothetical contribution schedule. Returns are assumed, not guaranteed.',
  },
  {
    question: 'How does compound investment growth work?',
    answer:
      'Regular end-of-period contributions grow with FV = PMT × ((1+r)^n − 1) / r, with r derived from the annual effective return.',
  },
  {
    question: 'Are investment returns guaranteed?',
    answer:
      'No. Markets, fees, and taxes can differ. This tool shows mathematical scenarios only.',
  },
  {
    question: 'How do I calculate cigarettes avoided?',
    answer:
      'Cigarettes avoided ≈ average cigarettes per day × smoke-free days.',
  },
  {
    question: 'Can I enter my actual quit date?',
    answer:
      'Yes—enable quit-date tracking to estimate days elapsed, cigarettes avoided, and money not spent since that date (session-only).',
  },
  {
    question: 'What happens financially when I stop smoking?',
    answer:
      'You stop the ongoing cigarette cash outlay at your prior rate. That avoided spend can be consumed, saved, or invested—allocation is yours.',
  },
  {
    question: 'How can I set a savings goal?',
    answer:
      'Enter goal amounts in the milestones section to estimate days needed with and without the assumed investment return.',
  },
  {
    question: 'How quickly can savings accumulate?',
    answer:
      'Higher daily costs and higher allocation percentages shorten the time to reach a cash goal; investment assumptions can accelerate or reverse outcomes.',
  },
  {
    question: 'What health benefits can occur after quitting?',
    answer:
      'Public-health agencies describe cardiovascular and respiratory improvements after quitting, but individual outcomes vary. This calculator does not predict health results.',
  },
  {
    question: 'Where can I find support to quit smoking?',
    answer:
      'Consider clinicians, national quitlines, and organizations such as WHO, CDC, NHS, or NCI resources in your country.',
  },
];

import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PERIOD_PRODUCTS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'What Is a Period Products Cost Calculator?' },
  { id: 'how-much', label: 'How Much Do Period Products Cost?' },
  { id: 'how-calc', label: 'How to Calculate Menstrual Product Costs' },
  { id: 'products', label: 'Menstrual Products and Their Costs' },
  { id: 'disp-vs-reu', label: 'Disposable vs Reusable Period Products' },
  { id: 'tampons-year', label: 'How Much Do Tampons Cost Per Year?' },
  { id: 'pads-year', label: 'How Much Do Pads Cost Per Year?' },
  { id: 'cup-cost', label: 'How Much Does a Menstrual Cup Cost?' },
  { id: 'underwear', label: 'How Much Does Period Underwear Cost?' },
  { id: 'usage', label: 'How Many Products Are Used Each Cycle?' },
  { id: 'cycle-spend', label: 'How Cycle Length Affects Spending' },
  { id: 'lifetime', label: 'Lifetime Cost Projections' },
  { id: 'poverty', label: 'Period Poverty Around the World' },
  { id: 'what-poverty', label: 'What Is Period Poverty?' },
  { id: 'shopping', label: 'Shopping Inequalities' },
  { id: 'pink-tax', label: 'Period Products and the Pink Tax' },
  { id: 'taxes', label: 'Menstrual Product Taxes' },
  { id: 'sustainable', label: 'Sustainable Menstrual Products' },
  { id: 'eco', label: 'Eco-Friendly Menstruation' },
  { id: 'reduce', label: 'How to Reduce Menstrual Product Expenses' },
  { id: 'budget', label: 'Period Product Budgeting Tips' },
  { id: 'how-to-use', label: 'How to Use This Calculator' },
  { id: 'examples', label: 'Worked Calculation Examples' },
  { id: 'mistakes', label: 'Common Calculation Mistakes' },
  { id: 'limits', label: 'Limitations of Long-Term Estimates' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'ppc-faq', label: 'Frequently Asked Questions' },
];

export const PERIOD_PRODUCTS_FAQS: readonly FAQItem[] = [
  {
    question: 'How much do period products cost per month?',
    answer:
      'Average monthly cost ≈ annual cost ÷ 12. Annual cost = cost per period × (365.2425 ÷ cycle days). Example: $6/period on a 28-day cycle ≈ $78.27/year ≈ $6.52/month.',
  },
  {
    question: 'How much do period products cost per year?',
    answer:
      'Multiply cost per period by periods per year. With a 28-day cycle there are about 13.04 periods per average Gregorian year.',
  },
  {
    question: 'How much does a lifetime of periods cost?',
    answer:
      'Lifetime totals are projections from assumed years, prices, and cycle length—not a prediction of any individual’s future cycles. Use the horizon selector (e.g. 20–40 years) with your own prices.',
  },
  {
    question: 'How many tampons does someone use per period?',
    answer:
      'Usage varies widely. Many people use roughly 10–20 tampons per period; enter your own count for accurate budgeting.',
  },
  {
    question: 'How many pads are needed per period?',
    answer:
      'Also highly individual. Common planning ranges are about 10–20+ pads depending on flow and change frequency.',
  },
  {
    question: 'How do I calculate tampon cost per cycle?',
    answer:
      'Unit cost = box price ÷ tampons per box. Cost per period = unit cost × tampons used (plus extras/waste if you track them).',
  },
  {
    question: 'Are reusable period products cheaper?',
    answer:
      'Often lower over multi-year horizons after the upfront purchase, but results depend on price, lifespan, replacements, and whether you still buy backups.',
  },
  {
    question: 'How much money can a menstrual cup save?',
    answer:
      'Compare horizon totals for disposable vs cup in comparison mode. Savings = higher horizon cost − lower horizon cost.',
  },
  {
    question: 'Is period underwear more expensive than disposable pads?',
    answer:
      'Upfront yes; annualized cost depends on quantity, unit price, and lifespan. Compare both in the calculator with your local prices.',
  },
  {
    question: 'How long does a menstrual cup last?',
    answer:
      'Manufacturer guidance often ranges from about 1–10 years depending on material and care. Enter the lifespan you expect and replace earlier if damaged.',
  },
  {
    question: 'How often do reusable pads need replacement?',
    answer:
      'Depends on fabric quality and washing. Many people plan on multi-year use; set lifespan years to match your experience.',
  },
  {
    question: 'What is period poverty?',
    answer:
      'Period poverty refers to inadequate access to menstrual products, sanitation, education, or related resources. Definitions and prevalence estimates vary by country and study year.',
  },
  {
    question: 'What is the pink tax?',
    answer:
      '“Pink tax” is a popular term for higher prices sometimes charged for products marketed toward women. Whether a specific product is priced that way is an empirical question—compare local shelf prices.',
  },
  {
    question: 'Are menstrual products taxed?',
    answer:
      'Sales tax/VAT rules differ by jurisdiction and change over time. Use the optional tax field only if your entered prices exclude tax.',
  },
  {
    question: 'How can I reduce menstrual product costs?',
    answer:
      'Track actual usage, compare unit prices, consider reusables if suitable, watch for bulk discounts, and avoid double-counting backup products.',
  },
  {
    question: 'Can I compare multiple menstrual products?',
    answer:
      'Yes—enable comparison mode to evaluate two product setups, savings percent, and break-even when cumulative costs cross.',
  },
  {
    question: 'How does cycle length change annual expenses?',
    answer:
      'Shorter cycles mean more periods per year and higher annual disposable spend for the same per-period usage.',
  },
  {
    question: 'Are reusable menstrual products more environmentally friendly?',
    answer:
      'They can reduce single-use waste, but lifecycle impacts depend on materials, washing energy/water, and product lifetime. This tool budgets money, not emissions.',
  },
  {
    question: 'How accurate are lifetime menstrual product cost estimates?',
    answer:
      'They inherit uncertainty in prices, inflation, cycle regularity, and product lifespan. Treat them as scenario planning, not forecasts.',
  },
  {
    question: 'Can I calculate costs in different currencies?',
    answer:
      'Yes. Select a currency for formatting and enter all prices in that currency. This calculator does not convert exchange rates.',
  },
];

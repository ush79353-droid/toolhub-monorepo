import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Beauty Products Calculator?' },
  { id: 'applications', label: 'How Many Applications Are in a Product?' },
  { id: 'usage-calc', label: 'How to Calculate Product Usage' },
  { id: 'efficiency', label: 'What Is Product Efficiency?' },
  { id: 'usable', label: 'Estimate Usable Product Quantity' },
  { id: 'per-app', label: 'How Much Product Per Application?' },
  { id: 'lifespan', label: 'How Long Does a Beauty Product Last?' },
  { id: 'cost-app', label: 'Cost Per Application' },
  { id: 'daily-cost', label: 'Daily Beauty Expenses' },
  { id: 'monthly-cost', label: 'Monthly Beauty Expenses' },
  { id: 'annual-cost', label: 'Annual Beauty Spending' },
  { id: 'replace-freq', label: 'Product Replacement Frequency' },
  { id: 'mascara', label: 'Applications in a Mascara Tube' },
  { id: 'foundation', label: 'How Long Foundation Lasts' },
  { id: 'moisturizer', label: 'How Long Moisturizer Lasts' },
  { id: 'serum', label: 'How Long Face Serum Lasts' },
  { id: 'sunscreen', label: 'How Long Sunscreen Lasts' },
  { id: 'lipstick', label: 'Uses in a Lipstick' },
  { id: 'perfume', label: 'Sprays in a Perfume Bottle' },
  { id: 'qty-vs-usable', label: 'Quantity vs Usable Quantity' },
  { id: 'volume-weight', label: 'Volume vs Weight' },
  { id: 'compare-prices', label: 'Compare Beauty Product Prices' },
  { id: 'cost-app-vs-pack', label: 'Cost Per Application vs Container' },
  { id: 'waste', label: 'Reduce Product Waste' },
  { id: 'expiry', label: 'Expiration Dates' },
  { id: 'pao', label: 'Period After Opening' },
  { id: 'budget', label: 'Track Your Beauty Budget' },
  { id: 'estimate', label: 'Estimate Product Consumption' },
  { id: 'mistakes', label: 'Common Calculation Mistakes' },
  { id: 'purchase-tips', label: 'Tips for Planning Purchases' },
  { id: 'bp-faq', label: 'Frequently Asked Questions' },
];

export const BP_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate the number of applications in a beauty product?',
    answer:
      'Usable quantity ÷ amount per application. Example: 9 mL usable ÷ 0.1 mL/app = 90 theoretical applications. Complete applications use Math.floor of that value.',
  },
  {
    question: 'How long does a tube of mascara last?',
    answer:
      'Consumption lifespan = applications ÷ average apps per calendar day. Hygiene guidance often recommends replacing mascara sooner than empty—treat those limits separately.',
  },
  {
    question: 'How many applications are in 10 mL of mascara?',
    answer:
      'At 90% usable and 0.1 mL per use: usable = 9 mL → 90 applications. Change the per-application amount to match your brush load.',
  },
  {
    question: 'How long does a bottle of foundation last?',
    answer:
      'Divide usable mL (or g) by your typical pump/dropper amount, then divide by average daily applications from your weekly schedule.',
  },
  {
    question: 'How much foundation is used per application?',
    answer:
      'It varies widely. Start with an illustrative 0.3–0.5 mL and weigh or measure your actual routine for better accuracy.',
  },
  {
    question: 'What is the cost per application?',
    answer:
      'Product price ÷ theoretical applications. A $15 product with 90 uses costs about $0.17 per application.',
  },
  {
    question: 'How do I calculate cost per application?',
    answer:
      'First compute usable quantity and applications, then divide price by theoretical applications. Zero applications are invalid (division by zero).',
  },
  {
    question: 'How long does a 30 mL serum last?',
    answer:
      'Example: 100% usable, 0.3 mL/app, once daily → 100 apps ≈ 100 calendar days at 7 usage days/week.',
  },
  {
    question: 'How long does a 50 mL moisturizer last?',
    answer:
      'Example: 0.4 mL twice daily on 7 days/week → 125 apps ÷ 2 apps/day ≈ 62.5 calendar days.',
  },
  {
    question: 'How many uses are in a lipstick?',
    answer:
      'Use mass units (g/oz). Example: 3.5 g stick, 0.02 g per application → 175 theoretical uses if fully usable.',
  },
  {
    question: 'How do I calculate daily product usage?',
    answer:
      'Per-application amount × applications on a usage day. Average calendar-day use multiplies by (usage days ÷ 7).',
  },
  {
    question: 'How do I calculate monthly beauty expenses?',
    answer:
      'Amortized monthly cost ≈ (cost/app × apps/usage day × days/week × 52) ÷ 12. That is not the same as cash spent buying whole packs that month.',
  },
  {
    question: 'How do I calculate annual beauty spending?',
    answer:
      'Weekly amortized cost × 52, or compare to ceil(annual usage ÷ usable container) × price for whole-pack cash estimates.',
  },
  {
    question: 'How can I estimate when a product will run out?',
    answer:
      'Add floor(lifespan days) to your start date for an estimated final usable day; the next day is a simple replacement-day estimate. Results are approximate.',
  },
  {
    question: 'What is usable product percentage?',
    answer:
      'The share of labeled quantity you expect to extract. Packaging leftovers and pumps that stop early often leave some product behind.',
  },
  {
    question: 'Why is some product left inside packaging?',
    answer:
      'Viscosity, bottle geometry, pumps, and tubes can trap residue. Lower usable % models that leftover.',
  },
  {
    question: 'How do I convert fluid ounces to milliliters?',
    answer:
      '1 US fl oz = 29.5735295625 mL. The calculator converts volume units automatically within the volume dimension.',
  },
  {
    question: 'Can I convert grams to milliliters?',
    answer:
      'Not without density. Mass and volume stay separate here unless you measure both yourself outside the tool.',
  },
  {
    question: 'How do I compare two beauty products?',
    answer:
      'Enable comparison, enter Product B size, usable %, price, and habits. Compare applications, cost/app, lifespan, and amortized monthly/annual costs.',
  },
  {
    question: 'Is a larger container always more economical?',
    answer:
      'Not always. Check cost per application and waste risk (expiry/PAO). A larger pack can cost more per use if you discard unused product.',
  },
  {
    question: 'How do I estimate how many beauty products I need yearly?',
    answer:
      'Annual usage ÷ usable quantity per pack gives container equivalents; round up for whole purchases.',
  },
  {
    question: 'Can I calculate the cost of my skincare routine?',
    answer:
      'Run the calculator per product (cleanser, serum, moisturizer, etc.) and sum amortized monthly or annual costs.',
  },
  {
    question: 'How can I reduce beauty product waste?',
    answer:
      'Match pack size to lifespan before PAO/expiry, store correctly, and avoid under-dosing products that need a stated amount (e.g., sunscreen).',
  },
  {
    question: 'Does product expiration affect usage estimates?',
    answer:
      'Yes as a separate constraint. Enter PAO/expiry to see whether shelf life arrives before consumption run-out.',
  },
  {
    question: 'How do I estimate perfume applications?',
    answer:
      'Optionally use sprays × assumed mL per spray, or enter mL per wearing directly. Assumptions are editable.',
  },
  {
    question: 'How often should beauty products be replaced?',
    answer:
      'Follow manufacturer hygiene, PAO, and expiry guidance. Consumption math alone is not a safety schedule.',
  },
  {
    question: 'What happens if I use a product twice daily?',
    answer:
      'Set applications per usage day to 2. Lifespan halves versus once-daily use when other inputs stay fixed.',
  },
  {
    question: 'How do I calculate usage on weekdays only?',
    answer:
      'Set usage days per week to 5. Average calendar-day applications become apps × 5/7.',
  },
  {
    question: 'Can I use different currencies?',
    answer:
      'Yes—the currency selector labels prices. It does not convert historical purchase amounts between currencies.',
  },
  {
    question: 'Can I use this calculator on mobile?',
    answer:
      'Yes. The layout is single-column on small screens with full-width inputs and expandable sections.',
  },
];

import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Toothpaste Calculator?' },
  { id: 'how-works', label: 'How the Calculator Works' },
  { id: 'how-much', label: 'How Much Toothpaste Do You Need?' },
  { id: 'per-brush', label: 'How Much Per Brushing?' },
  { id: 'pea', label: 'What Is a Pea-Sized Amount?' },
  { id: 'children', label: 'How Much Should Children Use?' },
  { id: 'daily', label: 'Consumption Per Day' },
  { id: 'monthly', label: 'Consumption Per Month' },
  { id: 'yearly', label: 'Consumption Per Year' },
  { id: 'how-long', label: 'How Long Does a Tube Last?' },
  { id: 'durability', label: 'How to Calculate Durability' },
  { id: 'wastage', label: 'How Wastage Affects Tube Life' },
  { id: 'reduce-waste', label: 'How to Reduce Waste' },
  { id: 'individuals', label: 'Use for Individuals' },
  { id: 'families', label: 'Use for Families' },
  { id: 'tubes-needed', label: 'How Many Tubes Does a Household Need?' },
  { id: 'costs', label: 'How to Calculate Costs' },
  { id: 'cost-brush', label: 'Cost Per Brushing' },
  { id: 'monthly-cost', label: 'Monthly Expenses' },
  { id: 'annual-cost', label: 'Annual Expenses' },
  { id: 'compare', label: 'How to Compare Prices' },
  { id: 'per-ml', label: 'Price Per Tube vs Per mL' },
  { id: 'bigger', label: 'Does a Bigger Tube Offer Better Value?' },
  { id: 'density', label: 'Density and Unit Conversions' },
  { id: 'mistakes', label: 'Common Calculation Mistakes' },
  { id: 'budget', label: 'Practical Budget Planning' },
  { id: 'ages', label: 'Usage for Different Age Groups' },
  { id: 'storage', label: 'Storage and Expiration' },
  { id: 'buying', label: 'Buying Tips' },
  { id: 'limits', label: 'Calculator Limitations' },
  { id: 'tp-faq', label: 'Frequently Asked Questions' },
];

export const TP_FAQS: readonly FAQItem[] = [
  {
    question: 'How much toothpaste do I need for a month?',
    answer:
      'Daily household mL × 30. Example: 2 mL/day → 60 mL/month. Tubes needed = ceil(60 ÷ usable capacity).',
  },
  {
    question: 'How much toothpaste does one person use?',
    answer:
      'Portion × brushes per day. With a 0.25 mL pea-sized assumption twice daily → 0.5 mL/person/day.',
  },
  {
    question: 'How long does a toothpaste tube last?',
    answer:
      'Usable mL ÷ daily household mL. Example: 90 usable ÷ 2 daily = 45 days.',
  },
  {
    question: 'How long does a 100 mL toothpaste tube last?',
    answer:
      'Depends on wastage and habits. At 10% wastage and 2 mL/day household use → 45 days.',
  },
  {
    question: 'How long does a 75 mL toothpaste tube last?',
    answer:
      'Usable = 75 × (1 − wastage%). Divide by daily household consumption for days.',
  },
  {
    question: 'How long does a 4 oz tube of toothpaste last?',
    answer:
      'Convert ounces to mL with density (mass) or use US fl oz if the label is volume, then apply wastage and daily use.',
  },
  {
    question: 'How much toothpaste should I use per brushing?',
    answer:
      'Follow product labels and dental guidance for your age. This calculator’s pea/rice presets are approximate volumes for math only.',
  },
  {
    question: 'What is a pea-sized amount of toothpaste?',
    answer:
      'An educational portion size often discussed for young children. Here it defaults to ≈0.25 mL as a labeled assumption—not a prescribed clinical dose.',
  },
  {
    question: 'How much toothpaste should children use?',
    answer:
      'Guidance commonly distinguishes rice-grain amounts for younger children and pea-sized amounts for ages about 3–6 under caregiver supervision. Confirm with a dental professional.',
  },
  {
    question: 'How much toothpaste should adults use?',
    answer:
      'Adult habits vary. Use Custom portion to match what you actually squeeze—do not assume the child-oriented pea preset is required.',
  },
  {
    question: 'How many times should I brush my teeth daily?',
    answer:
      'Many public-health messages encourage twice daily brushing. Enter your actual frequency here; this tool does not prescribe a medical routine.',
  },
  {
    question: 'How much toothpaste does a family use?',
    answer:
      'Portion × brushes/person × people. Four people at 0.25 mL × 2 brushes → 2 mL/day.',
  },
  {
    question: 'How many toothpaste tubes do I need per month?',
    answer:
      'ceil(monthly mL ÷ usable mL per tube). Leftover usable volume after buying whole tubes is not shown as a fractional purchase.',
  },
  {
    question: 'How many toothpaste tubes does a family need per year?',
    answer:
      'ceil(yearly mL ÷ usable mL). Example: 730 mL/year ÷ 90 usable ≈ 9 tubes.',
  },
  {
    question: 'How do I calculate toothpaste consumption?',
    answer:
      'Normalize everything to mL, subtract wastage for usable capacity, then multiply portion × brushes × people for daily use.',
  },
  {
    question: 'How do I calculate toothpaste tube durability?',
    answer:
      'Durability (days) = usable capacity ÷ daily household consumption. Zero usable capacity makes durability unavailable.',
  },
  {
    question: 'How much toothpaste is wasted?',
    answer:
      'Wastage % × tube capacity. You set the percentage to match tube leftovers, caps, or over-squeezing habits.',
  },
  {
    question: 'How can I reduce toothpaste wastage?',
    answer:
      'Squeeze smaller portions, finish tubes more completely, and use the savings compare to see whole-tube purchase differences.',
  },
  {
    question: 'What is the average price of toothpaste?',
    answer:
      'Prices vary by brand and region. Enter your local tube price—this tool does not invent market averages.',
  },
  {
    question: 'How much does toothpaste cost per brushing?',
    answer:
      '(Tube price × portion mL) ÷ usable mL. Example: ($5 × 0.25) ÷ 90 ≈ $0.0139.',
  },
  {
    question: 'How much does toothpaste cost per month?',
    answer:
      'Consumption cost uses usable $/mL × monthly mL. Purchase cost uses monthly whole tubes × price—these can differ.',
  },
  {
    question: 'How much does toothpaste cost per year?',
    answer:
      'Same split: prorated consumption vs ceil(yearly use ÷ usable) × price.',
  },
  {
    question: 'How do I calculate toothpaste price per mL?',
    answer:
      'Price ÷ capacity mL, and also price ÷ usable mL after wastage for a fairer unit cost.',
  },
  {
    question: 'Is buying a larger toothpaste tube cheaper?',
    answer:
      'Compare price per usable mL and durability under your habits—not sticker price alone.',
  },
  {
    question: 'How do I compare toothpaste prices?',
    answer:
      'Use the optional A/B panel with capacity, price, and wastage in the same currency.',
  },
  {
    question: 'Does toothpaste expire?',
    answer:
      'Many tubes show an expiration or PAO marking. Follow the package; this calculator does not validate shelf life.',
  },
  {
    question: 'How should toothpaste be stored?',
    answer:
      'Typically cool and dry with the cap closed. Extreme heat can affect texture; check the label.',
  },
  {
    question: 'Can I use expired toothpaste?',
    answer:
      'Ask a dental professional or pharmacist. This tool does not recommend using expired products.',
  },
  {
    question: 'What affects toothpaste consumption?',
    answer:
      'Portion size, brushes per day, household size, wastage, and whether multiple bathrooms share tubes.',
  },
  {
    question: 'How can I save money on toothpaste?',
    answer:
      'Match portion to need, cut avoidable wastage, and compare larger vs smaller packs on usable $/mL.',
  },
];

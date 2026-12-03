import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TPT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Toilet Paper Tariff Calculator?' },
  { id: 'how-works', label: 'How the Calculator Works' },
  { id: 'household-need', label: 'How Much Does a Household Need?' },
  { id: 'one-person', label: 'How Many Rolls Does One Person Use?' },
  { id: 'consumption', label: 'How to Calculate Consumption' },
  { id: 'packs', label: 'How to Calculate Packs Required' },
  { id: 'what-tariff', label: 'What Is an Import Tariff?' },
  { id: 'how-tariffs', label: 'How Import Tariffs Work' },
  { id: 'customs-value', label: 'What Is Customs Value?' },
  { id: 'ad-valorem', label: 'What Is an Ad Valorem Tariff?' },
  { id: 'pass-through', label: 'What Is Tariff Pass-Through?' },
  { id: 'retail-impact', label: 'How Tariffs Can Affect Retail Prices' },
  { id: 'not-equal', label: 'Why Duty ≠ Automatic Shelf Increase' },
  { id: 'us-ca', label: 'US and Canadian Price Differences' },
  { id: 'domestic-imported', label: 'Domestic vs Imported' },
  { id: 'compare-products', label: 'How to Compare Products' },
  { id: 'per-roll-sheet', label: 'Price Per Roll vs Per Sheet' },
  { id: 'costs', label: 'How to Calculate Costs' },
  { id: 'before', label: 'Expense Before Tariffs' },
  { id: 'after', label: 'Expense After Tariffs' },
  { id: 'monthly', label: 'Monthly Expenses' },
  { id: 'annual', label: 'Annual Expenses' },
  { id: 'fx', label: 'How Exchange Rates Affect Costs' },
  { id: 'import-prices', label: 'Why Import Prices May Change' },
  { id: 'supply-chains', label: 'Supply Chains and Retail Prices' },
  { id: 'scenarios', label: 'How to Compare Tariff Scenarios' },
  { id: 'savings', label: 'How to Estimate Household Savings' },
  { id: 'reduce', label: 'How to Reduce Expenses' },
  { id: 'bulk', label: 'Bulk vs Smaller Packs' },
  { id: 'mistakes', label: 'Common Tariff Calculation Mistakes' },
  { id: 'limits', label: 'Limitations of Tariff Cost Models' },
  { id: 'tpt-faq', label: 'Frequently Asked Questions' },
];

export const TPT_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a toilet paper tariff?',
    answer:
      'An import duty that may apply to toilet paper classified under customs rules. This calculator models an ad valorem duty on a customs value you enter—it does not look up live HS codes or legal rates.',
  },
  {
    question: 'Will toilet paper be affected by tariffs?',
    answer:
      'It depends on product classification, origin, destination, exemptions, and timing. Enter a rate only when you have a source; otherwise treat scenarios as hypothetical.',
  },
  {
    question: 'Can tariffs increase toilet paper prices?',
    answer:
      'They can raise importer costs. Whether retail prices rise depends on pass-through, margins, and competition—not on the duty alone.',
  },
  {
    question: 'How much can tariffs increase toilet paper costs?',
    answer:
      'Modeled consumer increase ≈ customs duty × pass-through %. Example: $0.80 duty × 75% pass-through ≈ $0.60 per pack—illustrative only.',
  },
  {
    question: 'Are toilet paper prices going up?',
    answer:
      'This tool does not forecast market prices. Compare your own before/after scenarios and dated price observations separately.',
  },
  {
    question: 'How do import tariffs work?',
    answer:
      'Typically an ad valorem percentage of customs value (or other duty bases). Retail shelf price is usually not the customs valuation basis.',
  },
  {
    question: 'Who pays import tariffs?',
    answer:
      'Importers generally remit duties to customs. Consumers may indirectly pay some, none, or all of that cost depending on pricing decisions.',
  },
  {
    question: 'Does the consumer pay the full tariff?',
    answer:
      'Not necessarily. Pass-through can be anywhere from 0% to 100% (or more in complex markets). Use the pass-through control to explore assumptions.',
  },
  {
    question: 'What is tariff pass-through?',
    answer:
      'The share of a duty (and related import costs) assumed to appear in the consumer price. It is a modeling knob, not a prediction.',
  },
  {
    question: 'How do I calculate a tariff?',
    answer:
      'Duty = customs value × (rate ÷ 100). Keep customs value separate from baseline retail unless you explicitly enable a retail-as-proxy option.',
  },
  {
    question: 'How do I estimate the price after a tariff?',
    answer:
      'Modeled pack price ≈ baseline retail + (duty × pass-through) + other import charges, then optional sales tax on that subtotal.',
  },
  {
    question: 'What is the difference between customs value and retail price?',
    answer:
      'Customs value is the dutiable basis under customs rules. Retail is what a shopper pays. Mixing them without labeling creates misleading duty math.',
  },
  {
    question: 'Are imported toilet paper products more expensive?',
    answer:
      'Not always. Compare price per 100 sheets after FX and after your modeled duty impact. Quality and sheet size still differ.',
  },
  {
    question: 'Is Canadian toilet paper cheaper than US toilet paper?',
    answer:
      'It depends on pack specs and the CAD/USD rate you enter. Normalize to price per 100 sheets in one currency before concluding.',
  },
  {
    question: 'How do exchange rates affect toilet paper prices?',
    answer:
      'CAD prices converted with your CAD-per-USD input can change which option looks cheaper. This tool does not fetch live FX.',
  },
  {
    question: 'How much toilet paper does a family need?',
    answer:
      'People × sheets/person/day × days, then ceil to rolls and packs. Presets are sheet-normalized from a 200-sheet reference roll.',
  },
  {
    question: 'How many toilet paper rolls should I buy?',
    answer:
      'Use rolls-needed mode for your supply period, then round packs up. Optional safety stock adds a reserve before rounding.',
  },
  {
    question: 'How many toilet paper packs do I need?',
    answer:
      'ceil(rolls required ÷ rolls per pack). Leftover sheets after buying whole packs appear in results.',
  },
  {
    question: 'How long does a toilet paper pack last?',
    answer:
      'Convert packs to sheets, divide by daily household sheets. Supply-duration mode does this from inventory.',
  },
  {
    question: 'How do I calculate the price per roll?',
    answer:
      'Pack price ÷ rolls per pack. Prefer price per 100 sheets when roll sizes differ.',
  },
  {
    question: 'How do I calculate the price per sheet?',
    answer:
      'Pack price ÷ (rolls × sheets per roll). Results show price per 100 sheets for readability.',
  },
  {
    question: 'How much toilet paper does a household use per month?',
    answer:
      'Daily sheets × 30 (fixed calculation month). Annual uses × 365 for consumption cost projections.',
  },
  {
    question: 'How much toilet paper does a household spend per year?',
    answer:
      'Sheet-based yearly cost uses cost per sheet before/after modeled prices. Purchase totals use whole packs for a chosen period.',
  },
  {
    question: 'Is buying toilet paper in bulk cheaper?',
    answer:
      'Compare price per 100 sheets and leftover after pack rounding. Larger packs are not automatically cheaper.',
  },
  {
    question: 'How can I reduce toilet paper costs?',
    answer:
      'Match buys to measured use, compare domestic vs modeled import on a per-sheet basis, and avoid oversized safety stock.',
  },
  {
    question: 'Can retailers absorb tariff costs?',
    answer:
      'Yes—that is the 0% pass-through case. Markets may also pass through partially or fully.',
  },
  {
    question: 'Do tariffs always increase prices?',
    answer:
      'No. Absorption, exemptions, FX moves, and competition can offset or delay retail changes.',
  },
  {
    question: 'How can I compare tariff scenarios?',
    answer:
      'Enable scenario tables for hypothetical 0–25% rates and pass-through ladders, plus custom alt rates you enter.',
  },
  {
    question: 'What is the difference between a tariff and sales tax?',
    answer:
      'A tariff is typically an import duty on customs value. Sales tax is usually a domestic tax on a taxable selling price. This tool can apply both as separate inputs.',
  },
  {
    question: 'Can the tariff calculator predict future toilet paper prices?',
    answer:
      'No. It models user-defined scenarios for planning comparisons and does not forecast trade policy or retail pricing.',
  },
];

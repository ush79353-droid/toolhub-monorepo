import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const UNIT_PRICE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is Unit Price?' },
  { id: 'calculator', label: 'What Is a Unit Price Calculator?' },
  { id: 'how-calc', label: 'How to Calculate Unit Price' },
  { id: 'formula', label: 'Unit Price Formula Explained' },
  { id: 'vs-total', label: 'Price Per Unit vs Total Price' },
  { id: 'compare-two', label: 'How to Compare Two Products' },
  { id: 'packages', label: 'How to Compare Different Package Sizes' },
  { id: 'per-kg', label: 'How to Calculate Price Per Kilogram' },
  { id: 'per-g', label: 'How to Calculate Price Per Gram' },
  { id: 'per-l', label: 'How to Calculate Price Per Liter' },
  { id: 'per-item', label: 'How to Calculate Price Per Item' },
  { id: 'diff-units', label: 'Comparing Products Sold in Different Units' },
  { id: 'bulk', label: 'How to Compare Bulk Purchases' },
  { id: 'when-bulk', label: 'When Is Buying in Bulk Cheaper?' },
  { id: 'discount', label: 'How to Calculate Unit Price After a Discount' },
  { id: 'tax', label: 'How Taxes Affect Unit Price' },
  { id: 'shipping', label: 'How Shipping Costs Affect Unit Price' },
  { id: 'pct', label: 'How to Calculate Percentage Savings' },
  { id: 'multipack', label: 'How to Compare Multi-Pack Items' },
  { id: 'grocery', label: 'Grocery Shopping Examples' },
  { id: 'household', label: 'Unit Pricing for Household Products' },
  { id: 'construction', label: 'Unit Pricing for Construction Materials' },
  { id: 'mistakes', label: 'Common Unit Price Calculation Mistakes' },
  { id: 'tips', label: 'Tips for Smarter Price Comparisons' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'up-faq', label: 'Frequently Asked Questions' },
];

export const UNIT_PRICE_FAQS: readonly FAQItem[] = [
  {
    question: 'What is unit price?',
    answer:
      'The cost of one standardized amount of product—for example price per kilogram or per liter—after normalizing package size.',
  },
  {
    question: 'How do I calculate unit price?',
    answer:
      'Divide the effective total price by the total quantity in a common base unit: Unit Price = Total Price ÷ Total Quantity.',
  },
  {
    question: 'What is the formula for unit price?',
    answer:
      'Unit Price = Total Price / Total Quantity. Scale by a reference amount (e.g. ×0.1 for per 100 g when quantity is in kg).',
  },
  {
    question: 'How do I calculate price per kilogram?',
    answer:
      'Convert the package weight to kilograms, then divide price by that weight. Example: 750 ÷ 1.5 kg = 500/kg.',
  },
  {
    question: 'How do I calculate price per gram?',
    answer:
      'Convert to grams (or use kg and divide by 1000). Price per gram = price / grams.',
  },
  {
    question: 'How do I calculate price per liter?',
    answer:
      'Convert volume to liters, then divide price by liters. 750 mL at 300 → 400/L.',
  },
  {
    question: 'How do I calculate price per item?',
    answer:
      'Divide total price by the number of countable pieces (accounting for pairs/dozens if used).',
  },
  {
    question: 'How do I compare products of different sizes?',
    answer:
      'Normalize both packages to the same base unit and comparison reference, then compare unit prices.',
  },
  {
    question: 'How do I compare 500 g and 1 kg packages?',
    answer:
      'Convert 500 g to 0.5 kg (or both to grams), divide each price by its quantity, and compare.',
  },
  {
    question: 'Is buying in bulk always cheaper?',
    answer:
      'No. Compare unit prices after discounts, tax, and fees. Bulk can be more expensive per unit.',
  },
  {
    question: 'How do I calculate unit price for a multipack?',
    answer:
      'Total quantity = quantity per package × package count. Unit price = bundle price ÷ total quantity.',
  },
  {
    question: 'How do I calculate unit price after a discount?',
    answer:
      'Apply the discount to get the effective price, then divide by quantity. Percent: P×(1−D/100).',
  },
  {
    question: 'How do taxes affect unit price?',
    answer:
      'If tax is excluded, add it before dividing. If tax is already included, do not add it again.',
  },
  {
    question: 'How do I compare prices in pounds and kilograms?',
    answer:
      'Convert both weights to kilograms (1 lb = 0.45359237 kg) before comparing unit prices.',
  },
  {
    question: 'How do I compare liters and milliliters?',
    answer:
      '1 L = 1000 mL. Convert to liters (or mL), then compare price per liter.',
  },
  {
    question: 'How do I calculate the cheaper option?',
    answer:
      'The lower normalized unit price is cheaper. Equal within a tiny tolerance counts as a tie.',
  },
  {
    question: 'How do I calculate percentage savings?',
    answer:
      'Savings% = (UP_expensive − UP_cheap) / UP_expensive × 100.',
  },
  {
    question: 'Can I compare products in different currencies?',
    answer:
      'Not in this calculator. Both options share one currency label with no FX conversion.',
  },
  {
    question: 'What is the difference between unit price and retail price?',
    answer:
      'Retail (shelf) price is what you pay for the package; unit price normalizes that cost per standard amount.',
  },
  {
    question: 'Why is unit pricing useful when grocery shopping?',
    answer:
      'It reveals which package size or brand is actually cheaper when labels use different units.',
  },
];

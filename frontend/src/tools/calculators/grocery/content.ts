import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GROCERY_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'What Is a Grocery Calculator?' },
  { id: 'why-budget', label: 'Why You Should Create a Grocery Budget' },
  { id: 'how-much', label: 'How Much Should You Spend on Groceries?' },
  { id: 'one', label: 'Grocery Budget for One Person' },
  { id: 'couple', label: 'Grocery Budget for Couples' },
  { id: 'family', label: 'Grocery Budget for Families' },
  { id: 'household', label: 'How Household Size Affects Grocery Spending' },
  { id: 'monthly', label: 'How to Calculate Monthly Grocery Costs' },
  { id: 'weekly', label: 'How to Calculate Weekly Grocery Costs' },
  { id: 'percent', label: 'Grocery Spending as a Percentage of Income' },
  { id: 'build', label: 'How to Build a Grocery Budget' },
  { id: 'item-cost', label: 'How to Calculate Grocery Item Costs' },
  { id: 'compare', label: 'How to Compare Grocery Prices' },
  { id: 'discounts', label: 'How to Calculate Grocery Discounts' },
  { id: 'taxes', label: 'How to Estimate Grocery Taxes' },
  { id: 'reduce', label: 'How to Reduce Grocery Spending' },
  { id: 'meals', label: 'Meal Planning and Grocery Budgets' },
  { id: 'list', label: 'Grocery Shopping List Strategies' },
  { id: 'overspend', label: 'How to Avoid Grocery Overspending' },
  { id: 'track', label: 'How to Track Grocery Expenses' },
  { id: 'per-person', label: 'Grocery Cost Per Person' },
  { id: 'vs-actual', label: 'Grocery Budget vs Actual Spending' },
  { id: 'mistakes', label: 'Common Grocery Budgeting Mistakes' },
  { id: 'how-to-use', label: 'How to Use the Grocery Calculator' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'grocery-faq', label: 'Frequently Asked Questions' },
];

export const GROCERY_FAQS: readonly FAQItem[] = [
  {
    question: 'How much should one person spend on groceries per month?',
    answer:
      'There is no universal amount. Costs vary by country, city, diet, and prices. Use your income-based target or tracked spending, then divide by household size for a per-person figure.',
  },
  {
    question: 'How much should a couple spend on groceries?',
    answer:
      'Couples often spend less per person than singles due to shared meals, but totals depend on preferences. Model two adults in this calculator and compare spending to your chosen budget percentage.',
  },
  {
    question: 'What is a reasonable grocery budget for a family of four?',
    answer:
      'It depends on ages, diet, and location. Enter 2 adults + 2 children (or your actual counts), set an income percentage or known spending, and review monthly/yearly totals—avoid treating any single figure as an official average.',
  },
  {
    question: 'What percentage of income should go toward groceries?',
    answer:
      'Common rules of thumb exist, but they are not universal. This tool defaults to 15% only as an editable assumption. Adjust to your household priorities and local food costs.',
  },
  {
    question: 'How do I calculate monthly grocery expenses?',
    answer:
      'Convert daily/weekly/biweekly/yearly spending into a monthly figure using average-year factors (e.g., weekly × 52.1775/12), or enter a monthly amount directly.',
  },
  {
    question: 'How can I calculate weekly grocery spending?',
    answer:
      'If you know monthly spend, weekly ≈ monthly ÷ (52.1775/12). Or track receipts for a typical week and annualize carefully.',
  },
  {
    question: 'How can I reduce my grocery bill?',
    answer:
      'Plan meals, shop with a list, compare unit prices, use targeted discounts, cut waste, and cook more staples. Compare current vs target spending in the savings section.',
  },
  {
    question: 'How do I make a grocery shopping budget?',
    answer:
      'Choose an income-based target or a fixed trip budget, then build a shopping list with quantities, prices, discounts, and taxes so the cart total stays within that limit.',
  },
  {
    question: 'What is the average cost of groceries per person?',
    answer:
      'Averages vary widely by region and time. This calculator computes your own per-person cost from your inputs rather than inventing regional statistics.',
  },
  {
    question: "How do I calculate a grocery item's total cost?",
    answer:
      'Subtotal = quantity × unit price. Apply percent or fixed discount (capped at subtotal), then tax on the discounted amount. Item total = discounted subtotal + tax.',
  },
  {
    question: 'How do I compare prices between grocery stores?',
    answer:
      'Compare unit prices (package price ÷ quantity) only when quantities use compatible units. The cheaper unit price wins for like-for-like packages.',
  },
  {
    question: 'How do I calculate discounts on groceries?',
    answer:
      'Percent: discount = subtotal × percent/100. Fixed: subtract the amount, never exceeding the subtotal. This tool applies discounts before tax by default.',
  },
  {
    question: 'How do I estimate grocery spending for a large family?',
    answer:
      'Enter accurate adult/child counts, use realistic spending or an income percentage, and scale shopping lists by quantity. Needs differ by age and diet.',
  },
  {
    question: 'How much should I budget for food each week?',
    answer:
      'Convert your monthly target to weekly with the period tools, or set weekly spending and review the monthly equivalent.',
  },
  {
    question: 'How can I save money on grocery shopping?',
    answer:
      'Unit-price compare, buy sale items you will use, avoid impulse extras, and track category spending to find cuts that matter.',
  },
  {
    question: 'What is the difference between grocery spending and dining expenses?',
    answer:
      'Grocery spending is food (and related items) purchased for home. Dining out is restaurant or takeout spending—budget them separately for clarity.',
  },
  {
    question: 'How do I calculate food spending as a percentage of income?',
    answer:
      'Monthly grocery spending ÷ monthly income × 100, when income is greater than zero.',
  },
  {
    question: 'How can I track grocery expenses?',
    answer:
      'Keep receipts or a shopping list with prices, categorize items, and compare totals to your monthly target in this calculator.',
  },
  {
    question: 'Is buying in bulk always cheaper?',
    answer:
      'Not always. Compare unit prices and factor spoilage risk. A larger package is only cheaper if you use it before waste erodes savings.',
  },
  {
    question: 'How do I calculate my grocery budget per meal?',
    answer:
      'Cost per meal ≈ monthly grocery budget ÷ (household size × meals/day × days/month). This is an average allocation, not the true cost of each meal.',
  },
];

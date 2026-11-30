import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HOUSE_CLEANING_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'What Is a House Cleaning Cost Calculator?' },
  { id: 'how-much', label: 'How Much Does House Cleaning Cost?' },
  { id: 'by-hours', label: 'How to Estimate Cleaning Cost by Hours' },
  { id: 'by-area', label: 'How to Calculate Cleaning Cost by Square Footage' },
  { id: 'by-room', label: 'How to Calculate Cleaning Cost by Room' },
  { id: 'hourly-rates', label: 'Hourly Cleaning Rates Explained' },
  { id: 'per-cleaner', label: 'Price per Cleaner vs Price per Team' },
  { id: 'standard-vs-deep', label: 'Standard Cleaning vs Deep Cleaning' },
  { id: 'move-in-out', label: 'Move-In and Move-Out Cleaning' },
  { id: 'per-sqft', label: 'House Cleaning Cost per Square Foot' },
  { id: 'apartment', label: 'Apartment Cleaning Cost' },
  { id: 'by-bedrooms', label: 'House Cleaning Cost by Bedroom Count' },
  { id: 'bathroom', label: 'Bathroom Cleaning Prices' },
  { id: 'kitchen', label: 'Kitchen Cleaning Prices' },
  { id: 'factors', label: 'Factors That Affect Cleaning Prices' },
  { id: 'supplies', label: 'Cleaning Supplies and Equipment Costs' },
  { id: 'extras', label: 'Additional Cleaning Service Charges' },
  { id: 'weekly', label: 'Weekly House Cleaning Costs' },
  { id: 'biweekly', label: 'Biweekly Cleaning Costs' },
  { id: 'monthly', label: 'Monthly Cleaning Costs' },
  { id: 'one-time-vs-recurring', label: 'One-Time vs Recurring Cleaning' },
  { id: 'budget', label: 'House Cleaning Budget Planning' },
  { id: 'compare', label: 'How to Compare Cleaning Quotes' },
  { id: 'save', label: 'Ways to Reduce House Cleaning Expenses' },
  { id: 'examples', label: 'Example House Cleaning Calculations' },
  { id: 'how-to-use', label: 'How to Use the House Cleaning Cost Calculator' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'house-cleaning-faq', label: 'Frequently Asked Questions' },
];

export const HOUSE_CLEANING_FAQS: readonly FAQItem[] = [
  {
    question: 'How much does house cleaning cost per hour?',
    answer:
      'Hourly rates vary by city, experience, and whether the quote is per cleaner or for a whole team. Enter the rate you were quoted—this calculator does not invent market averages.',
  },
  {
    question: 'How do I calculate house cleaning costs?',
    answer:
      'Choose hourly (rate × hours × cleaners when priced per cleaner), area (area × price per unit), or rooms (sum of quantity × price per room). Add extras, supplies, fees, discounts, and tax as needed.',
  },
  {
    question: 'How much should I pay a house cleaner?',
    answer:
      'Pay what matches the agreed rate type and scope. Confirm whether the hourly figure covers one cleaner or the entire crew, and what extras are included.',
  },
  {
    question: 'How much does it cost to clean a three-bedroom house?',
    answer:
      'There is no universal price. Estimate with your hours and rate, your square footage and area rate, or room-by-room prices for bedrooms, baths, kitchen, and living areas.',
  },
  {
    question: 'How much does deep cleaning cost?',
    answer:
      'Deep cleans usually take longer or carry a surcharge you negotiate. Select Deep Cleaning and enter your own percentage or fixed surcharge—nothing is auto-multiplied.',
  },
  {
    question: 'How much does move-out cleaning cost?',
    answer:
      'Move-out jobs often include ovens, fridges, and detailed bathrooms. Model base labor or rooms, then add those extras at quoted unit prices.',
  },
  {
    question: 'How much does apartment cleaning cost?',
    answer:
      'Apartments can be cheaper because of smaller area, but kitchens and baths still dominate time. Use area or room mode with your quoted rates.',
  },
  {
    question: 'What is the average cleaning cost per square foot?',
    answer:
      'Published averages differ widely. Prefer a rate from your local quote. This tool computes cost ÷ area from your inputs and labels whether extras and tax are included.',
  },
  {
    question: 'How do cleaning companies calculate prices?',
    answer:
      'Common methods are hourly labor, flat area rates, and room menus, plus travel, supplies, and minimum booking floors. Match the method your provider uses.',
  },
  {
    question: 'Is hourly or flat-rate cleaning cheaper?',
    answer:
      'Neither is always cheaper. Use the optional quote comparison to enter separate hourly, area, and room estimates and see the spread.',
  },
  {
    question: 'How long does it take to clean a house?',
    answer:
      'Elapsed time depends on size, condition, and crew size. Person-hours = cleaners × elapsed hours; a two-person crew finishing in four hours uses eight person-hours.',
  },
  {
    question: 'How many cleaners do I need?',
    answer:
      'More cleaners usually shorten elapsed time. Under per-cleaner pricing, cost scales with headcount; under team pricing, the team rate already covers the crew.',
  },
  {
    question: 'What factors affect house cleaning prices?',
    answer:
      'Property size, soil level, pets, furnished spaces, extras (ovens, carpets), travel, supplies, frequency discounts, and taxes.',
  },
  {
    question: 'How much does weekly house cleaning cost?',
    answer:
      'Weekly annual projection uses 52 visits × cost per visit. Monthly average is annual ÷ 12. Apply any recurring discount before tax if that is how your quote works.',
  },
  {
    question: 'How much does biweekly house cleaning cost?',
    answer:
      'Every-two-weeks schedules use 26 visits per year in this calculator’s calendar average. Confirm your provider’s actual visit count.',
  },
  {
    question: 'What is included in standard house cleaning?',
    answer:
      'Scope varies by company. Typically dusting, floors, bathrooms, and kitchen surfaces—not always ovens, windows, or laundry. Enter extras separately when they are billed apart.',
  },
  {
    question: 'How much extra does oven cleaning cost?',
    answer:
      'Enter oven cleaning as an extra service with quantity and unit price from your quote. The tool does not invent an oven surcharge.',
  },
  {
    question: 'Should cleaning supplies be included in the quote?',
    answer:
      'Often yes. If supplies are included, leave that option checked so materials and equipment are not double-counted. Uncheck to add separate supply costs.',
  },
  {
    question: 'How do I calculate a cleaner’s hourly wage vs service price?',
    answer:
      'Service rates may include overhead, travel, and profit. This calculator models the customer-facing price you enter—not employer payroll costs.',
  },
  {
    question: 'How can I save money on cleaning services?',
    answer:
      'Declutter before the visit, keep a recurring schedule if discounts apply, handle light daily tidying yourself, and compare quotes with the same scope checklist.',
  },
];

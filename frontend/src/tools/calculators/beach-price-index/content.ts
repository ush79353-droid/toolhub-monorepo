import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BEACH_PRICE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is the Beach Price Index?' },
  { id: 'how-works', label: 'How Does the Beach Price Index Work?' },
  { id: 'how-calc', label: 'How to Calculate the Beach Price Index' },
  { id: 'included', label: 'What Expenses Are Included?' },
  { id: 'sunscreen', label: 'Why Sunscreen Prices Matter' },
  { id: 'water', label: 'Bottled Water Prices at Beach Destinations' },
  { id: 'food', label: 'Food and Drink Expenses' },
  { id: 'fees', label: 'Beach Facility and Entry Fees' },
  { id: 'day-budget', label: 'How to Estimate a Beach-Day Budget' },
  { id: 'compare', label: 'How to Compare Beach Destinations' },
  { id: 'why-vary', label: 'Why Beach Prices Vary Between Locations' },
  { id: 'seasonal', label: 'How Seasonal Demand Affects Beach Prices' },
  { id: 'vacation', label: 'How to Estimate Vacation Expenses' },
  { id: 'affordable', label: 'How to Plan an Affordable Beach Vacation' },
  { id: 'food-save', label: 'How to Reduce Beach Food Expenses' },
  { id: 'amenities', label: 'How to Save Money on Beach Amenities' },
  { id: 'group', label: 'How to Calculate Group Beach Costs' },
  { id: 'multiday', label: 'How to Estimate Multi-Day Beach Expenses' },
  { id: 'budgets', label: 'How to Compare Vacation Budgets' },
  { id: 'basket-vs-trip', label: 'Index Basket vs Total Trip Cost' },
  { id: 'budget-friendly', label: 'Tips for Finding Budget-Friendly Beaches' },
  { id: 'comparison-use', label: 'Using a Beach Vacation Cost Comparison' },
  { id: 'mistakes', label: 'Common Beach Budgeting Mistakes' },
  { id: 'choose', label: 'Choosing a Beach Destination Based on Budget' },
  { id: 'examples', label: 'Practical Beach Price Index Examples' },
  { id: 'bpi-faq', label: 'Frequently Asked Questions' },
];

export const BEACH_PRICE_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the Beach Price Index?',
    answer:
      'A custom six-item beach-day expense basket (sunscreen, water, beer, ice cream, lunch, facility fee). It is not an official published cost-of-living index.',
  },
  {
    question: 'How is the Beach Price Index calculated?',
    answer: 'BPI = sunscreen + water + beer + ice cream + lunch + facility fee.',
  },
  {
    question: 'What expenses are included?',
    answer:
      'Only the six basket items you enter. Hotels, flights, and transport are excluded unless you add them in the vacation estimator’s extra daily field.',
  },
  {
    question: 'Why is sunscreen included?',
    answer:
      'It is a common beach-day purchase and often a noticeable local retail price signal.',
  },
  {
    question: 'Why is bottled water included?',
    answer:
      'Hydration purchases are frequent at beaches and easy to price consistently across destinations.',
  },
  {
    question: 'Does the Beach Price Index include transportation?',
    answer: 'No. Keep transport out of the six-item BPI unless you model it separately.',
  },
  {
    question: 'Does the index include hotel costs?',
    answer: 'No. Lodging belongs in broader trip budgeting, not the core BPI basket.',
  },
  {
    question: 'Does the index include beach entry fees?',
    answer:
      'Yes—via the facility fee field for entry, chairs, or club access you choose to represent.',
  },
  {
    question: 'How do I compare two beach destinations?',
    answer:
      'Open Compare two destinations, enter the same six categories for each place, and review absolute and percentage differences.',
  },
  {
    question: 'What makes a beach destination expensive?',
    answer:
      'Relative to another destination you entered, a higher six-item total. This tool does not invent universal “expensive” thresholds.',
  },
  {
    question: 'How can I plan a budget-friendly beach vacation?',
    answer:
      'Compare baskets, use item quantities for multi-day trips, and check remaining budget against your ceiling.',
  },
  {
    question: 'How much should I budget for one beach day?',
    answer:
      'Start with a complete BPI for that destination, then adjust for your actual purchase plan.',
  },
  {
    question: 'How do I estimate beach costs for a family?',
    answer:
      'Use the vacation estimator with per-item quantities (shared sunscreen, multiple lunches, etc.) instead of multiplying the whole BPI blindly.',
  },
  {
    question: 'How do I calculate multi-day beach expenses?',
    answer:
      'Set quantities across the trip (for example lunches = travelers × days) and optional extra daily costs.',
  },
  {
    question: 'How can I reduce beach food costs?',
    answer:
      'Pack snacks, share larger meals, or lower lunch/ice cream quantities in the vacation model.',
  },
  {
    question: 'Are private beaches more expensive?',
    answer:
      'Often facility fees are higher. Enter those fees in the basket to compare fairly.',
  },
  {
    question: 'How does tourism season affect beach prices?',
    answer:
      'Peak season can raise food, rentals, and entry fees. Re-enter prices for the season you will visit.',
  },
  {
    question: 'Can I calculate beach costs in different currencies?',
    answer:
      'Yes as a denomination label. Convert prices yourself first—this calculator does not apply FX rates.',
  },
  {
    question: 'What is the difference between Beach Price Index and vacation cost?',
    answer:
      'BPI is one predefined basket. Vacation cost uses separate quantities across travelers and days.',
  },
  {
    question: 'How accurate is a Beach Price Index estimate?',
    answer:
      'It matches the prices you enter. It is not a live destination price feed.',
  },
  {
    question: 'Can I compare beaches in different countries?',
    answer:
      'Yes if all prices are expressed in one currency denomination before entry.',
  },
  {
    question: 'How do I include additional expenses?',
    answer:
      'Use Extra $/day in the vacation estimator or raise specific item quantities.',
  },
  {
    question: 'Can I calculate costs for multiple travelers?',
    answer:
      'Yes—set travelers for context and model quantities (e.g., lunches) accordingly.',
  },
  {
    question: 'How do I calculate the percentage difference between beaches?',
    answer:
      '(A − B) ÷ B × 100 when B > 0. If B is zero, percentage difference is not shown.',
  },
  {
    question: 'How do I use the Beach Price Index to plan a trip?',
    answer:
      'Build a comparable basket, optionally compare destinations, then expand into quantity-based vacation and budget views.',
  },
];

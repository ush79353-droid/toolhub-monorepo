import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BACK_TO_SCHOOL_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Back to School Calculator' },
  { id: 'what', label: 'What Is a Back to School Calculator?' },
  { id: 'how-much', label: 'How Much Does Back-to-School Shopping Cost?' },
  { id: 'expenses', label: 'Understanding School Shopping Expenses' },
  { id: 'create-budget', label: 'How to Create a Back-to-School Budget' },
  { id: 'clothing', label: 'Planning School Clothing Expenses' },
  { id: 'uniforms', label: 'Estimating School Uniform Costs' },
  { id: 'shoes', label: 'Budgeting for School Shoes' },
  { id: 'electronics', label: 'School Electronics and Technology Expenses' },
  { id: 'supplies-list', label: 'School Supplies Shopping Checklist' },
  { id: 'stationery', label: 'Estimating Stationery Expenses' },
  { id: 'backpacks', label: 'School Backpacks and Accessories' },
  { id: 'multiple', label: 'How to Plan for Multiple Children' },
  { id: 'elementary', label: 'Budgeting for Elementary School' },
  { id: 'middle', label: 'Budgeting for Middle School' },
  { id: 'high', label: 'Budgeting for High School' },
  { id: 'college', label: 'Budgeting for College Students' },
  { id: 'reduce', label: 'How to Reduce Back-to-School Expenses' },
  { id: 'new-used', label: 'Buying New vs. Second-Hand School Supplies' },
  { id: 'compare', label: 'How to Compare School Shopping Prices' },
  { id: 'discounts', label: 'Understanding Discounts and Sales' },
  { id: 'checklist', label: 'How to Build a School Shopping Checklist' },
  { id: 'save-weeks', label: 'How to Save Money Before School Starts' },
  { id: 'total', label: 'How to Calculate Your Total School Budget' },
  { id: 'overspend', label: 'How to Avoid Overspending' },
  { id: 'example', label: 'Example Back-to-School Budget' },
  { id: 'essential', label: 'Essential vs. Optional School Purchases' },
  { id: 'mistakes', label: 'Common School Shopping Budget Mistakes' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'bts-faq', label: 'Frequently Asked Questions' },
];

export const BACK_TO_SCHOOL_FAQS: readonly FAQItem[] = [
  {
    question: 'How much should I budget for back-to-school shopping?',
    answer:
      'Set a planned budget you can afford, then list needed items by category. Costs vary widely by school requirements, grade level, and location—use your own prices rather than national averages.',
  },
  {
    question: 'How do I calculate school shopping expenses?',
    answer:
      'For each item, multiply quantity by unit price, apply any discount, then sum clothing, electronics, shoes, supplies, and miscellaneous. Remaining budget = planned − total.',
  },
  {
    question: 'What are typical back-to-school expenses?',
    answer:
      'Common groups include clothing or uniforms, footwear, backpacks, stationery, textbooks or workbooks, optional electronics, fees, and transport. Your school list is the best guide.',
  },
  {
    question: 'How can I save money on school supplies?',
    answer:
      'Reuse last year’s usable items, shop sales with a list, compare unit prices, buy only required brands when mandated, and avoid impulse add-ons.',
  },
  {
    question: 'How much should I spend on school clothes?',
    answer:
      'Start from the school dress code and what still fits. Prioritize uniforms or core pieces, then accessories. Track clothing as its own category so it does not crowd out supplies.',
  },
  {
    question: 'How do I budget for school uniforms?',
    answer:
      'List each required piece with quantity and price (including spare sets if needed). Apply known discounts. Uniforms often dominate the clothing category for policy schools.',
  },
  {
    question: 'How do I calculate costs for multiple children?',
    answer:
      'Enter combined shopping lines, then divide total estimated cost by the number of students for an average per child. Sibling hand-me-downs can reduce quantities.',
  },
  {
    question: 'How much do school shoes cost?',
    answer:
      'Prices depend on brand, durability, and whether sports shoes are separate. Enter your local quotes for school, sports, and indoor pairs instead of assuming a fixed amount.',
  },
  {
    question: 'What school supplies are essential?',
    answer:
      'Essentials are items on the official class list plus basics needed daily (writing tools, notebooks, bag, lunch/water if required). Optional extras can wait.',
  },
  {
    question: 'How can I reduce school shopping costs?',
    answer:
      'Set a hard planned budget, mark optional items, use discounts carefully, reuse supplies, and check the remaining budget after every category edit.',
  },
  {
    question: 'Should I buy school supplies in bulk?',
    answer:
      'Bulk can lower unit price for consumables you will use, but it is not a saving if unused items expire or go unused. Compare total need first.',
  },
  {
    question: 'Is it better to buy school supplies early?',
    answer:
      'Early shopping can catch sales and avoid shortages, but lists may change. Buy durable must-haves early; wait on uncertain optional items.',
  },
  {
    question: 'How do I compare school supply prices?',
    answer:
      'Compare the same item size/brand using unit price after discount. Factor shipping or travel cost. This calculator helps once you plug in the best quotes.',
  },
  {
    question: 'How do I calculate discounts?',
    answer:
      'Percent discount: cost = Q×P×(1−D). Optional fixed discount subtracts afterward, never below zero. Sum discount savings across items to see total off list price.',
  },
  {
    question: 'How do I estimate my remaining budget?',
    answer:
      'Remaining = planned budget − total estimated shopping cost. A negative value means you are over budget by that amount.',
  },
  {
    question: 'What if my school shopping exceeds my budget?',
    answer:
      'Trim optional lines, seek discounts, reuse items, or raise the planned budget deliberately. The over-budget amount shows how much to cut or fund.',
  },
  {
    question: 'How can I create a school shopping checklist?',
    answer:
      'Use category items as your list and mark each as purchased when bought. Track purchased vs remaining counts and estimated remaining spend.',
  },
  {
    question: 'What is a realistic school budget?',
    answer:
      'A realistic budget matches your household cash flow and the school’s required list. Build from line items upward rather than picking a round number alone.',
  },
  {
    question: 'How do I budget for school electronics?',
    answer:
      'Only add devices the student truly needs. Prefer average or used prices when appropriate, and keep electronics optional unless the school requires them.',
  },
  {
    question: 'How can I reuse supplies from the previous year?',
    answer:
      'Inventory binders, calculators, bags, and unused stationery before buying. Reduce quantities in this planner for anything still usable.',
  },
  {
    question: 'How do I plan school expenses for two children?',
    answer:
      'Set students to 2, list shared vs personal items, and review cost per student. Shared items (printer ink, some art supplies) need not be duplicated.',
  },
  {
    question: 'How much money should I save each week?',
    answer:
      'If you set a school start date, weekly target ≈ max(0, total − current savings) ÷ weeks remaining. Past or same-day starts make weekly targets unavailable.',
  },
  {
    question: 'What is the best way to organize school purchases?',
    answer:
      'Group by category, buy essentials first, mark purchases on the checklist, and recheck remaining budget after each trip.',
  },
  {
    question: 'How can students save money on textbooks?',
    answer:
      'Check used, digital, library, or edition requirements carefully. Confirm ISBN before buying so discounts are not wasted on the wrong edition.',
  },
  {
    question: 'How do I calculate the cost per student?',
    answer:
      'Cost per student = total estimated shopping cost ÷ number of students. It is an average, not a guarantee each child costs the same.',
  },
  {
    question: 'What is budget utilization?',
    answer:
      'Utilization = (total cost ÷ planned budget) × 100. If planned budget is zero, utilization is unavailable to avoid dividing by zero.',
  },
  {
    question: 'How do I track purchased school items?',
    answer:
      'Use the shopping checklist checkboxes. Purchased spending is an estimate from your entered prices, not a receipt total.',
  },
  {
    question: 'How can I prioritize essential purchases?',
    answer:
      'Fund required uniforms, footwear, bag, and listed supplies first. Delay optional electronics and extras until remaining budget allows.',
  },
  {
    question: 'How do I budget for school transportation?',
    answer:
      'Put transport under miscellaneous. For recurring fares, choose weekly or monthly frequency and enter the number of periods so they convert into season cost correctly.',
  },
  {
    question: 'How do I avoid impulse purchases during school shopping?',
    answer:
      'Shop with a list, set a planned budget, and ignore aisle promotions that are not on your checklist. Recheck remaining budget before adding new lines.',
  },
];

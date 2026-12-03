import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CM_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Coronavirus Mask Calculator?' },
  { id: 'estimate-need', label: 'How to Estimate Masks You Need' },
  { id: 'disp-vs-reuse', label: 'Disposable vs Reusable Masks' },
  { id: 'mask-types', label: 'Different Types of Face Masks' },
  { id: 'surgical-vs-resp', label: 'Surgical Masks vs Respirators' },
  { id: 'n95', label: 'What Is an N95 Respirator?' },
  { id: 'daily', label: 'Estimate Daily Mask Usage' },
  { id: 'weekly', label: 'Weekly Mask Requirements' },
  { id: 'monthly', label: 'Monthly Mask Requirements' },
  { id: 'annual', label: 'Annual Mask Requirements' },
  { id: 'costs', label: 'How to Calculate Mask Costs' },
  { id: 'cost-per-mask', label: 'Cost per Mask' },
  { id: 'cost-per-day', label: 'Mask Cost per Day' },
  { id: 'household', label: 'Household Mask Requirements' },
  { id: 'work', label: 'Masks Needed for Work' },
  { id: 'travel', label: 'Masks Needed for Travel' },
  { id: 'inventory', label: 'Plan Mask Inventory' },
  { id: 'boxes', label: 'Masks Needed per Box' },
  { id: 'compare-prices', label: 'Compare Mask Prices' },
  { id: 'budget-disp', label: 'Budget for Disposable Masks' },
  { id: 'reuse-rotation', label: 'Plan Reusable Mask Rotation' },
  { id: 'replacement', label: 'When Masks May Need Replacement' },
  { id: 'fit', label: 'Why Mask Fit Matters' },
  { id: 'materials', label: 'Understanding Mask Materials' },
  { id: 'manufacturer', label: 'Manufacturer Instructions' },
  { id: 'storage', label: 'Mask Storage Considerations' },
  { id: 'waste', label: 'Reduce Unnecessary Mask Waste Safely' },
  { id: 'mistakes', label: 'Common Calculation Mistakes' },
  { id: 'limits', label: 'Limits of Mask Calculators' },
  { id: 'cm-faq', label: 'Frequently Asked Questions' },
];

export const CM_FAQS: readonly FAQItem[] = [
  {
    question: 'How many masks do I need per day?',
    answer:
      'Enter your planned changes per active day, or estimate with ceil(wear hours ÷ hours per mask). Hours values are planning assumptions—not certified safe-use limits.',
  },
  {
    question: 'How many masks do I need for 30 days?',
    answer:
      'Active days ≈ 30 × (days/week ÷ 7), then × masks per active day. Example: 5 days/week × 2/day → about 42.9 → ceil to whole masks for purchases.',
  },
  {
    question: 'How many masks do I need for a month?',
    answer:
      'Monthly estimates here use an average month (365.2425/12 days) unless you enter exact start/end dates. Label results as averages when using that convention.',
  },
  {
    question: 'How many masks do I need for a year?',
    answer:
      'Weekly usage × 52, or plan a 365.2425-day period with your days/week ratio.',
  },
  {
    question: 'How do I calculate mask usage?',
    answer:
      'M ≈ active usage days × masks per active day. Active days ≈ planning days × (active days per week ÷ 7) unless you model exact weekdays.',
  },
  {
    question: 'How do I calculate the cost of disposable masks?',
    answer:
      'Purchase cost = masks to buy × price. Masks to buy = max(0, ceil(needed) − inventory). Consumption value = needed × price (not necessarily new spending).',
  },
  {
    question: 'How many masks are in a box?',
    answer:
      'Check the package. Enter masks per box in the bulk section to compute boxes to buy and surplus.',
  },
  {
    question: 'How many boxes should I buy?',
    answer:
      'ceil(masks still needed ÷ masks per box) after counting inventory and unopened boxes on hand.',
  },
  {
    question: 'What is the difference between surgical masks and respirators?',
    answer:
      'Surgical/medical masks are fluid-resistant barriers; respirators (when certified and fitted) are designed to reduce inhalation of airborne particles. They are not interchangeable for all settings.',
  },
  {
    question: 'What is an N95 respirator?',
    answer:
      'A filtering facepiece class that, when NIOSH-approved and properly fitted, filters ≥95% of certain particles. Product names alone do not prove certification.',
  },
  {
    question: 'Can disposable masks be reused?',
    answer:
      'Do not treat disposable surgical masks or disposable respirators as indefinitely reusable. Follow manufacturer and workplace guidance—this calculator does not invent reuse counts.',
  },
  {
    question: 'Can surgical masks be washed?',
    answer:
      'Disposable surgical masks are not designed to be washed like cloth. Follow manufacturer disposal guidance.',
  },
  {
    question: 'How do I plan reusable-mask inventory?',
    answer:
      'Size inventory for people × simultaneous wear × cleaning turnaround pipeline, plus spares. Care rules are product-specific.',
  },
  {
    question: 'How many reusable masks should I own?',
    answer:
      'Enough to cover wear while others are being cleaned, plus a spare reserve. The calculator estimates this from your interval and turnaround inputs.',
  },
  {
    question: 'How do I estimate mask needs for a family?',
    answer:
      'Enable household mode to multiply a shared disposable schedule, or run reusable mode with people count.',
  },
  {
    question: 'How much do masks cost per month?',
    answer:
      'Approximate monthly spend ≈ (weekly masks × price × 52) ÷ 12 from your schedule—or use period purchase cost for a specific plan.',
  },
  {
    question: 'How do I estimate yearly mask expenses?',
    answer:
      'Annual rate ≈ weekly usage × 52 × price. Separate that from one-time box purchases for a planning window.',
  },
  {
    question: 'What should I do if a mask becomes wet or damaged?',
    answer:
      'Replace it. Wet, soiled, damaged, or hard-to-breathe masks should not stay in service regardless of the planned change count.',
  },
  {
    question: 'Does mask fit matter?',
    answer:
      'Yes—especially for respirators. Gaps reduce effectiveness. Occupational use may require fit testing.',
  },
  {
    question: 'Are all masks equally protective?',
    answer:
      'No. Design, filtration, fit, and certification differ. Cost comparisons in this tool do not imply equal protection.',
  },
  {
    question: 'How do I select a mask for work?',
    answer:
      'Follow employer protocols, applicable OSHA/occupational rules, and product approvals. This calculator only sizes quantity and budget.',
  },
  {
    question: 'How do I plan mask requirements for travel?',
    answer:
      'Set the trip length as the planning period, days you will wear masks, and changes per day; subtract inventory already packed.',
  },
  {
    question: 'How do I calculate mask requirements for school?',
    answer:
      'Use school days per week and masks per school day over the term length; household mode can cover multiple students on a shared schedule.',
  },
  {
    question: 'How do I compare mask prices?',
    answer:
      'Compare effective price per mask (including box deals) for the same usage plan. Cheaper is not automatically better protection.',
  },
  {
    question: "What does the calculator's replacement frequency mean?",
    answer:
      'It is your planning assumption for how often you change masks—not a universal medical rule.',
  },
  {
    question: 'Can I use this calculator for reusable respirators?',
    answer:
      'Yes for inventory/filter cost planning. Filter replacement rules remain product- and setting-specific.',
  },
  {
    question: 'How does existing inventory affect purchase cost?',
    answer:
      'Purchase cost uses only the gap after inventory: max(0, needed − available) × price.',
  },
  {
    question: 'How can I reduce unnecessary mask purchases?',
    answer:
      'Match period length to real need, count inventory, avoid oversized bulk that expires unused, and do not under-protect to save money.',
  },
  {
    question: 'Does the calculator estimate COVID-19 infection risk?',
    answer:
      'No. It estimates quantities and costs only.',
  },
  {
    question: 'Can I use this calculator on mobile?',
    answer:
      'Yes—single-column layout with expandable sections and full-width inputs.',
  },
];

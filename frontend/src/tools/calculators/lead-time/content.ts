import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LEAD_TIME_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is-lt', label: 'What Is Lead Time?' },
  { id: 'what-is-calc', label: 'What Is a Lead Time Calculator?' },
  { id: 'mfg', label: 'Manufacturing Lead Time Explained' },
  { id: 'mfg-formula', label: 'Manufacturing Lead Time Formula' },
  { id: 'how-mfg', label: 'How to Calculate Manufacturing Lead Time' },
  { id: 'pre', label: 'Pre-production Lead Time' },
  { id: 'prod', label: 'Production Lead Time' },
  { id: 'post', label: 'Post-production Lead Time' },
  { id: 'order', label: 'Order Lead Time Explained' },
  { id: 'supply', label: 'Supply Chain Lead Time Explained' },
  { id: 'procurement', label: 'Procurement Lead Time' },
  { id: 'supplier', label: 'Supplier Lead Time' },
  { id: 'shipping', label: 'Shipping and Delivery Lead Time' },
  { id: 'vs-cycle', label: 'Lead Time vs. Cycle Time' },
  { id: 'vs-takt', label: 'Lead Time vs. Takt Time' },
  { id: 'vs-proc', label: 'Lead Time vs. Processing Time' },
  { id: 'cal-biz', label: 'Calendar Days vs. Business Days' },
  { id: 'delivery-date', label: 'How to Calculate an Estimated Delivery Date' },
  { id: 'start-date', label: 'How to Calculate a Required Start Date' },
  { id: 'reduce', label: 'How to Reduce Lead Time' },
  { id: 'causes', label: 'Causes of Long Lead Times' },
  { id: 'inventory', label: 'Lead Time in Inventory Management' },
  { id: 'project', label: 'Lead Time in Project Management' },
  { id: 'mfg-use', label: 'Lead Time in Manufacturing' },
  { id: 'ecommerce', label: 'Lead Time in E-commerce' },
  { id: 'logistics', label: 'Lead Time in Logistics' },
  { id: 'variability', label: 'Lead Time Variability' },
  { id: 'mistakes', label: 'Common Lead Time Calculation Mistakes' },
  { id: 'how-to-use', label: 'How to Use the Lead Time Calculator' },
  { id: 'examples', label: 'Lead Time Calculation Examples' },
  { id: 'lt-faq', label: 'Frequently Asked Questions' },
];

export const LEAD_TIME_FAQS: readonly FAQItem[] = [
  {
    question: 'What is lead time?',
    answer:
      'Lead time is the elapsed duration from a defined start event (order, kickoff, or material request) until a defined finish (receipt, shipment, or completion).',
  },
  {
    question: 'How do I calculate lead time?',
    answer:
      'For sequential stages, sum stage durations in a common unit. For orders, subtract the placement date from the receipt date using calendar or business days.',
  },
  {
    question: 'What is manufacturing lead time?',
    answer:
      'Typically pre-production + production + post-production time for a make process.',
  },
  {
    question: 'What is order lead time?',
    answer:
      'Time between placing an order and receiving it. This calculator uses receipt − order (start = day 0).',
  },
  {
    question: 'What is supply chain lead time?',
    answer:
      'The sum of sequential supply stages such as supplier processing, procurement, manufacturing, shipping, and optional customs/receiving.',
  },
  {
    question: 'What is procurement lead time?',
    answer:
      'Time to purchase and secure materials or services from request through confirmation or receipt, depending on your process definition.',
  },
  {
    question: 'What is supplier lead time?',
    answer:
      'Time the supplier needs to process and fulfill your request before goods ship or arrive.',
  },
  {
    question: 'What is production lead time?',
    answer:
      'Time spent in the production/transformation stage itself, excluding prep and finishing if those are tracked separately.',
  },
  {
    question: 'What is post-production lead time?',
    answer:
      'Finishing, packaging, QA, or staging after main production before the item is ready.',
  },
  {
    question: 'What is the manufacturing lead time formula?',
    answer: 'L = Ppre + Pproduction + Ppost (after converting to one unit).',
  },
  {
    question: 'What is the difference between lead time and cycle time?',
    answer:
      'Cycle time often measures how long one unit spends in a process step; lead time spans the full end-to-end wait from start to finish.',
  },
  {
    question: 'What is the difference between lead time and takt time?',
    answer:
      'Takt is the available production rate demanded by customers; lead time is how long fulfillment takes.',
  },
  {
    question: 'How do I calculate delivery lead time?',
    answer:
      'Use shipping/transit duration alone, or include it inside a supply-chain sum if that matches your definition.',
  },
  {
    question: 'How do I calculate lead time in business days?',
    answer:
      'Count only configured working days between dates, skipping weekends and listed holidays.',
  },
  {
    question: 'Does lead time include weekends?',
    answer:
      'Calendar mode includes weekends. Business mode excludes your configured weekend days.',
  },
  {
    question: 'Does lead time include holidays?',
    answer:
      'Only if you list them in the holidays field for business-day calculations. No national calendar is assumed.',
  },
  {
    question: 'How can I reduce manufacturing lead time?',
    answer:
      'Remove waiting, overlap where safe, improve changeovers, and shrink the longest stage first.',
  },
  {
    question: 'How does lead time affect inventory?',
    answer:
      'Longer lead times usually require more safety stock or earlier ordering to cover demand during the wait.',
  },
  {
    question: 'How does lead time affect customer satisfaction?',
    answer:
      'Shorter, more predictable lead times improve on-time delivery expectations when communicated clearly.',
  },
  {
    question: 'How do I estimate a completion date?',
    answer:
      'Add the lead duration to the start date in calendar or business-day mode (start = day 0).',
  },
  {
    question: 'How do I calculate an order start date?',
    answer:
      'Subtract lead time from the target completion date using the same day mode.',
  },
  {
    question: 'Can lead time be zero?',
    answer: 'Yes—if every stage is zero or dates are the same day.',
  },
  {
    question: 'Can lead time be negative?',
    answer:
      'No. This calculator rejects negative durations and receipt dates before order dates.',
  },
  {
    question: 'Why is lead time important?',
    answer:
      'It drives planning, quoting, inventory, and capacity decisions across operations and supply chains.',
  },
  {
    question: 'What causes long lead times?',
    answer:
      'Queues, poor coordination, long supplier cycles, transport delays, and rework are common causes.',
  },
];

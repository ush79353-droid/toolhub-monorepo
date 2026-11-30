import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MEETING_COST_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is-calc', label: 'What Is a Meeting Cost Calculator?' },
  { id: 'how-much', label: 'How Much Does a Meeting Cost?' },
  { id: 'why-matter', label: 'Why Meeting Costs Matter' },
  { id: 'how-calc', label: 'How to Calculate Meeting Costs' },
  { id: 'labor-formula', label: 'Meeting Labor Cost Formula' },
  { id: 'avg-vs-ind', label: 'Average Salary vs. Individual Salary' },
  { id: 'hourly-conv', label: 'Hourly Salary Conversion' },
  { id: 'annual-hourly', label: 'Annual Salary to Hourly Rate' },
  { id: 'prep-costs', label: 'Meeting Preparation Costs' },
  { id: 'hidden', label: 'Hidden Costs of Meetings' },
  { id: 'room-rental', label: 'Meeting Room Rental Costs' },
  { id: 'one-vs-rec', label: 'One-Time vs. Recurring Meetings' },
  { id: 'weekly', label: 'Weekly Meeting Cost' },
  { id: 'monthly', label: 'Monthly Meeting Cost' },
  { id: 'annual', label: 'Annual Meeting Cost' },
  { id: 'per-attendee', label: 'Cost Per Attendee' },
  { id: 'per-minute', label: 'Cost Per Meeting Minute' },
  { id: 'reduce', label: 'How to Reduce Meeting Costs' },
  { id: 'efficiency', label: 'How to Improve Meeting Efficiency' },
  { id: 'duration', label: 'Meeting Duration and Its Impact' },
  { id: 'size', label: 'Effects of Meeting Size' },
  { id: 'remote', label: 'Remote vs. In-Person Meeting Costs' },
  { id: 'compare', label: 'Meeting Cost Comparison' },
  { id: 'worth-it', label: 'When Are Meetings Worth the Cost?' },
  { id: 'examples', label: 'Meeting Cost Calculation Examples' },
  { id: 'mistakes', label: 'Common Meeting Cost Calculation Mistakes' },
  { id: 'how-to-use', label: 'How to Use This Calculator' },
  { id: 'cost-vs-value', label: 'Meeting Cost vs. Meeting Value' },
  { id: 'productivity', label: 'Meetings and Employee Productivity' },
  { id: 'budget', label: 'How to Estimate a Meeting Budget' },
  { id: 'mc-faq', label: 'Frequently Asked Questions' },
];

export const MEETING_COST_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a meeting cost calculator?',
    answer:
      'A tool that estimates the labor, preparation, and supplementary expense of a meeting from attendee compensation, duration, and related inputs.',
  },
  {
    question: 'How do I calculate the cost of a meeting?',
    answer:
      'Convert each attendee’s pay to an hourly rate, multiply by meeting hours (labor), add preparation cost and any cash expenses, then sum for total meeting cost.',
  },
  {
    question: 'How much does a one-hour meeting cost?',
    answer:
      'It equals the sum of attendees’ hourly rates for that hour, plus prep and extras. Example: eight people at $35/hour → $280 labor for one hour.',
  },
  {
    question: 'What is the formula for meeting cost?',
    answer:
      'Total = Labor + Preparation + Additional expenses. Labor ≈ combined hourly rate × meeting hours.',
  },
  {
    question: 'How do attendee salaries affect meeting cost?',
    answer:
      'Higher compensation or more attendees raises the combined hourly rate, so the same duration costs more in opportunity terms.',
  },
  {
    question: 'How do I convert annual salary to hourly pay?',
    answer:
      'Hourly ≈ annual salary ÷ (hours/day × days/week × weeks/year). With 8×5×52, divide by 2,080.',
  },
  {
    question: 'How do I calculate meeting cost with different salaries?',
    answer:
      'Use individual mode: sum each person’s hourly rate, then multiply by meeting hours.',
  },
  {
    question: 'What is the cost per attendee?',
    answer:
      'Total meeting cost divided by the number of attendees (undefined when the count is zero).',
  },
  {
    question: 'How much does a recurring meeting cost?',
    answer:
      'Multiply cost per meeting by how often it occurs (e.g., weekly count × weeks/year for an annualized total).',
  },
  {
    question: 'How do I calculate annual meeting cost?',
    answer:
      'For weekly series: cost per meeting × meetings per week × working weeks per year. For a yearly count: cost × meetings per year.',
  },
  {
    question: 'How do I calculate monthly meeting cost?',
    answer:
      'This calculator uses an annualized month: annual cost ÷ 12. That is not the same as weeks × 4.',
  },
  {
    question: 'What are the hidden costs of meetings?',
    answer:
      'Prep time, context switching, room or software fees, travel, and follow-up work are often omitted from the calendar block alone.',
  },
  {
    question: 'Should meeting preparation time be included?',
    answer:
      'Yes, if you want a fuller opportunity-cost picture. Choose organizer-only, all attendees, or a custom preparer count—do not assume everyone preps equally unless that matches reality.',
  },
  {
    question: 'How much does a meeting room cost?',
    answer:
      'It depends on venue and city. Enter room rental under additional expenses; it is a cash cost, separate from salary-based labor.',
  },
  {
    question: 'How long should a meeting last?',
    answer:
      'Only as long as needed for a clear decision or update. Shorter agendas cut labor cost linearly with duration.',
  },
  {
    question: 'How can I reduce meeting costs?',
    answer:
      'Invite fewer people, shorten the agenda, async updates where possible, protect prep to avoid overruns, and cancel standing meetings that lack outcomes.',
  },
  {
    question: 'Are virtual meetings cheaper?',
    answer:
      'They often avoid room and travel cash costs, but labor opportunity cost still scales with attendees and duration.',
  },
  {
    question: 'What is the cost of a 30-minute meeting?',
    answer:
      'Example: 10 people at $24/hour → 10 × 24 × 0.5 = $120 labor before prep and extras.',
  },
  {
    question: 'How does meeting size affect costs?',
    answer:
      'Labor cost scales roughly with headcount for a given average rate and duration.',
  },
  {
    question: 'What is the difference between meeting cost and meeting value?',
    answer:
      'Cost is the estimated resource burn; value is the decision, alignment, or risk avoided. Cost alone does not prove a meeting was worthwhile.',
  },
  {
    question: 'How do I calculate meeting cost per minute?',
    answer:
      'Divide total meeting cost by duration in minutes when duration is greater than zero.',
  },
  {
    question: 'How do I estimate a meeting budget?',
    answer:
      'Model typical attendees and length, add expected prep and venue/software, then multiply by planned occurrences for the quarter or year.',
  },
  {
    question: 'How do I compare two meeting scenarios?',
    answer:
      'Enter original and revised totals; savings = original − new, and percent = savings ÷ original × 100 when original &gt; 0.',
  },
  {
    question: 'How does overtime affect meeting costs?',
    answer:
      'If people are paid overtime premiums, use a higher effective hourly rate for those attendees; this calculator uses the rates you enter.',
  },
  {
    question: 'Can meeting cost be zero?',
    answer:
      'Yes if duration, rates, prep, and expenses are all zero—or if you intentionally model volunteer time as unpaid. Zero cost does not imply zero impact.',
  },
];

import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CORD_OF_WOOD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Cord of Wood Calculator' },
  { id: 'what', label: 'What Is a Cord of Wood?' },
  { id: 'how-much', label: 'How Much Is a Cord of Wood?' },
  { id: 'dims', label: 'Standard Cord Dimensions' },
  { id: 'ft3', label: 'How Many Cubic Feet Are in a Cord?' },
  { id: 'm3', label: 'How Many Cubic Meters Are in a Cord?' },
  { id: 'calc', label: 'How to Calculate a Cord of Firewood' },
  { id: 'face', label: 'What Is a Face Cord?' },
  { id: 'face-vs', label: 'Face Cord vs. Full Cord' },
  { id: 'rick', label: 'What Is a Rick of Wood?' },
  { id: 'vary', label: 'Why Face Cord Dimensions Vary' },
  { id: 'measure', label: 'How to Measure a Firewood Stack' },
  { id: 'irregular', label: 'How to Measure Irregular Wood Stacks' },
  { id: 'formula', label: 'Cord of Wood Formula' },
  { id: 'face-formula', label: 'Face Cord Formula' },
  { id: 'pct', label: 'Cord Percentage Formula' },
  { id: 'cost', label: 'How to Estimate Firewood Cost' },
  { id: 'price', label: 'How Much Does a Cord of Wood Cost?' },
  { id: 'hard-soft', label: 'Hardwood vs. Softwood' },
  { id: 'seasoned', label: 'Seasoned Firewood vs. Green Firewood' },
  { id: 'moisture', label: 'How Moisture Content Affects Firewood' },
  { id: 'weight', label: 'How Much Does a Cord of Wood Weigh?' },
  { id: 'heat', label: 'How Much Heat Does a Cord of Wood Produce?' },
  { id: 'stack-tips', label: 'Firewood Stacking Tips' },
  { id: 'storage', label: 'Firewood Storage and Seasoning' },
  { id: 'buy', label: 'How to Buy Firewood by Volume' },
  { id: 'mistakes', label: 'Common Firewood Measurement Mistakes' },
  { id: 'loose', label: 'Full Cord vs. Loose-Thrown Firewood' },
  { id: 'delivery', label: 'Firewood Delivery Considerations' },
  { id: 'examples', label: 'Firewood Calculator Examples' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'cord-faq', label: 'Frequently Asked Questions' },
];

export const CORD_OF_WOOD_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a cord of wood?',
    answer:
      'In the US, a full cord is a tightly stacked pile of firewood totaling 128 cubic feet, including the air spaces between logs.',
  },
  {
    question: 'How much wood is in one cord?',
    answer:
      'One full cord equals 128 ft³ of stacked volume—commonly pictured as an 8 × 4 × 4 ft stack, though other shapes with the same volume also qualify.',
  },
  {
    question: 'What are the standard dimensions of a cord?',
    answer:
      'A classic example is 8 ft long × 4 ft high × 4 ft deep. Any L × H × W combination that yields 128 ft³ is one full cord of stacked wood.',
  },
  {
    question: 'How many cubic feet are in one cord?',
    answer: '128 cubic feet of stacked firewood.',
  },
  {
    question: 'How many cubic meters are in one cord?',
    answer:
      'About 3.624556363776 m³ (128 × 0.028316846592).',
  },
  {
    question: 'How do I calculate a cord of wood?',
    answer:
      'Measure stack length, height, and depth in feet: V = L × H × W. Full cords = V / 128.',
  },
  {
    question: 'What is a face cord?',
    answer:
      'A face cord is commonly an 8 × 4 ft face that is one firewood log deep. Its cubic volume depends on that log length.',
  },
  {
    question: 'What is the difference between a face cord and a full cord?',
    answer:
      'A full cord is fixed at 128 ft³. A face cord’s volume varies with log length; with 16 in logs, three face cords roughly equal one full cord.',
  },
  {
    question: 'How many face cords are in one full cord?',
    answer:
      'For a 16 in reference depth, about three face cords (128 / 42.666… ≈ 3). Different log lengths change the count.',
  },
  {
    question: 'Is a face cord always 42.67 cubic feet?',
    answer:
      'No. That figure assumes an 8 × 4 × 16/12 ft stack. Shorter or longer logs change the reference volume.',
  },
  {
    question: 'What is a rick of wood?',
    answer:
      '“Rick” is a regional term that often means a face cord or a similarly sized pile. Confirm the seller’s dimensions in cubic feet.',
  },
  {
    question: 'Is a rick the same as a face cord?',
    answer:
      'Sometimes locally, but not always. Ask for L × H × depth in feet (or meters) rather than relying on the name alone.',
  },
  {
    question: 'How many cords are in a 4 × 4 × 8 stack?',
    answer:
      'If those are feet: V = 128 ft³ → exactly 1 full cord.',
  },
  {
    question: 'How many cords are in an 8 × 4 × 2 stack?',
    answer: 'V = 64 ft³ → 0.5 full cords (50%).',
  },
  {
    question: 'How do I calculate firewood volume in cubic meters?',
    answer:
      'Compute ft³ first, then multiply by 0.028316846592, or convert each dimension to meters and multiply.',
  },
  {
    question: 'How much does one cord of wood weigh?',
    answer:
      'It varies widely by species and moisture. Use an editable lb/cord assumption; do not treat any single number as universal.',
  },
  {
    question: 'Does green firewood weigh more than seasoned firewood?',
    answer:
      'Usually yes, because of higher moisture content. Volume (cords) stays based on stacked dimensions, not weight.',
  },
  {
    question: 'How much does one cord of firewood cost?',
    answer:
      'Market prices vary by region and species. Enter your local price per cord, face cord, or cubic unit—this tool does not hardcode rates.',
  },
  {
    question: 'How much heat can one cord of wood produce?',
    answer:
      'Heating energy depends on species and moisture. Enter BTU (or kWh) per cord if you have a documented figure; useful heat also depends on stove efficiency.',
  },
  {
    question: 'How should firewood be stacked?',
    answer:
      'Stack tightly and level for fair volume measurement, with air flow for seasoning. Loose-thrown piles occupy more space for less solid wood.',
  },
  {
    question: 'How do I measure a firewood pile?',
    answer:
      'Measure overall length, height, and depth of the stacked rectangle. For multiple piles, sum each V = L × H × W.',
  },
  {
    question: 'Does a cord include air gaps between logs?',
    answer:
      'Yes. A cord is stacked volume, so air spaces are included by definition.',
  },
  {
    question: 'Can firewood be sold by cubic foot?',
    answer:
      'Yes. Price per ft³ or m³ can be entered in the cost section alongside cord or face-cord pricing.',
  },
  {
    question: 'How many logs are in a cord?',
    answer:
      'There is no fixed count—log diameter and length vary. Use volume, not piece count, for buying.',
  },
  {
    question: 'What is the difference between stacked and loose firewood?',
    answer:
      'Stacked wood is measured in a neat pile (cord basis). Loose/thrown wood fills more space with more voids and is not the same as a stacked cord.',
  },
  {
    question: 'How do I calculate the cost of half a cord?',
    answer:
      'If price is per full cord, Cost = 0.5 × price. Example: 0.5 × $300 = $150 before fees/tax.',
  },
  {
    question: 'How many cords do I need for winter?',
    answer:
      'It depends on climate, home insulation, stove efficiency, and how much you heat with wood. Track past seasons rather than using a single universal number.',
  },
  {
    question: 'Does firewood species affect cord volume?',
    answer:
      'No. Species affects weight and heat content, not the 128 ft³ definition of a full cord.',
  },
  {
    question: 'How do I calculate multiple wood stacks?',
    answer:
      'Compute each stack’s volume, sum them, then divide the total by 128 for full cords.',
  },
  {
    question: 'How can I avoid buying less firewood than advertised?',
    answer:
      'Require stacked dimensions in feet (or meters), convert to ft³, divide by 128, and clarify whether the quote is a full cord or a face cord with a stated log length.',
  },
];

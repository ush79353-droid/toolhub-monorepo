import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BVS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Bath vs Shower Calculator?' },
  { id: 'which-more', label: 'Which Uses More Water?' },
  { id: 'shower-water', label: 'How Much Water Does a Shower Use?' },
  { id: 'bath-water', label: 'How Much Water Does a Bathtub Use?' },
  { id: 'flow', label: 'Understanding Shower Flow Rates' },
  { id: 'duration', label: 'How Duration Changes Consumption' },
  { id: 'tub-size', label: 'How Bathtub Size Affects Usage' },
  { id: 'compare-water', label: 'Comparing Water Consumption' },
  { id: 'heating', label: 'How Water-Heating Energy Is Calculated' },
  { id: 'efficiency', label: 'Understanding Heater Efficiency' },
  { id: 'electric-gas', label: 'Electric vs Gas Heating' },
  { id: 'shower-cost', label: 'How to Estimate Shower Costs' },
  { id: 'bath-cost', label: 'How to Estimate Bath Costs' },
  { id: 'weekly', label: 'Weekly Water Usage' },
  { id: 'annual', label: 'Annual Water Usage' },
  { id: 'savings', label: 'Annual Savings' },
  { id: 'reduce', label: 'Reduce Household Water Use' },
  { id: 'low-flow', label: 'Water-Saving Showerheads' },
  { id: 'prices', label: 'Local Water Prices' },
  { id: 'env', label: 'Environmental Impact of Hot Water' },
  { id: 'temp', label: 'How Temperature Affects Cost' },
  { id: 'long-shower', label: 'When Long Showers Beat Baths' },
  { id: 'measure-flow', label: 'Measure Shower Flow Rate' },
  { id: 'measure-bath', label: 'Estimate Bathtub Fill Volume' },
  { id: 'mistakes', label: 'Common Calculation Mistakes' },
  { id: 'water-tips', label: 'Water Conservation Tips' },
  { id: 'energy-tips', label: 'Energy Conservation Tips' },
  { id: 'assumptions', label: 'Comparison Assumptions' },
  { id: 'bath-less', label: 'When a Bath Uses Less Water' },
  { id: 'utility', label: 'Reduce Bathroom Utility Costs' },
  { id: 'bvs-faq', label: 'Frequently Asked Questions' },
];

export const BVS_FAQS: readonly FAQItem[] = [
  {
    question: 'Is a bath or shower better for saving water?',
    answer:
      'It depends on duration, flow rate, and fill volume. Short low-flow showers often use less than a full bath; long high-flow showers can use more.',
  },
  {
    question: 'How many liters does an 8-minute shower use?',
    answer: 'Flow × time. At 9.5 L/min: 9.5 × 8 = 76 liters.',
  },
  {
    question: 'How much water does a 10-minute shower use?',
    answer: 'At 9.5 L/min: 95 liters. At 6 L/min: 60 liters.',
  },
  {
    question: 'How much water does a standard bath use?',
    answer:
      'Often about 80–150 L of filled water, not the full geometric tub capacity. Enter your fill volume.',
  },
  {
    question: 'Is a bath cheaper than a shower?',
    answer:
      'Compare water + heating costs with your rates. Lower volume usually means lower variable cost, but long showers can reverse that.',
  },
  {
    question: 'Do longer showers use more water than baths?',
    answer: 'They can—when flow × minutes exceeds bath fill volume.',
  },
  {
    question: 'How can I calculate shower water consumption?',
    answer: 'Liters = (L/min) × minutes. Convert gallons if needed (× 3.785411784).',
  },
  {
    question: 'What is a typical shower flow rate?',
    answer:
      'Illustrative presets: ~6 L/min water-saving, ~9.5 standard, ~15 high-flow. Measure your fixture for accuracy.',
  },
  {
    question: 'What is a water-saving showerhead?',
    answer:
      'A fixture designed for lower flow while maintaining spray. Actual rates vary by model and pressure.',
  },
  {
    question: 'How much water can a low-flow showerhead save?',
    answer:
      'Roughly the flow difference × minutes × showers. Example: drop 9.5→6 L/min for 8 min saves ~28 L per shower.',
  },
  {
    question: 'Does shower temperature affect water usage?',
    answer:
      'Volume is set by flow and time. Temperature mainly changes heating energy, not liters.',
  },
  {
    question: 'How does shower temperature affect energy cost?',
    answer:
      'Higher ΔT from inlet temperature raises thermal kWh ≈ V × 4.186 × ΔT / 3600, then ÷ efficiency or COP.',
  },
  {
    question: 'How much does heating shower water cost?',
    answer:
      'Purchased energy × your electricity or gas price. Efficiency/COP scales purchased energy above useful heat.',
  },
  {
    question: 'How do I calculate annual shower expenses?',
    answer:
      'Per-shower cost × showers/week × 52 (this tool’s convention).',
  },
  {
    question: 'How do I calculate annual bath expenses?',
    answer: 'Per-bath cost × baths/week × 52.',
  },
  {
    question: 'Can I compare electric and gas water heating?',
    answer:
      'Yes—select heater type and enter separate electricity and gas prices. Do not reuse one tariff for both fuels.',
  },
  {
    question: 'How does heater efficiency affect cost?',
    answer:
      'Purchased energy = thermal ÷ efficiency (or ÷ COP for heat pumps). Lower efficiency raises bills.',
  },
  {
    question: 'How much water does a bathtub hold?',
    answer:
      'Usable fill is often less than labeled capacity. Prefer measuring filled volume or capacity × fill %.',
  },
  {
    question: 'How can I measure my bath water volume?',
    answer:
      'Time the fill with a known flow, use manufacturer usable capacity × fill fraction, or mark known liter increments.',
  },
  {
    question: 'How much money could switching from baths to showers save?',
    answer:
      'Use equal-frequency substitution: events × (bath cost − shower cost). Habit totals with different frequencies are not the same metric.',
  },
  {
    question: 'Can a shower use more water than a bath?',
    answer: 'Yes—long duration or high flow can exceed a modest bath fill.',
  },
  {
    question: 'What shower duration is most water-efficient?',
    answer:
      'Shorter is usually better for volume. Comfort and hygiene needs still matter—there is no universal “best” minute count.',
  },
  {
    question: 'How do I calculate weekly water consumption?',
    answer: 'Per-event liters × events per week for each habit.',
  },
  {
    question: 'Does a bath always use more energy?',
    answer:
      'No. Energy tracks heated mass and ΔT. A small coolish bath can use less heat than a long hot shower.',
  },
  {
    question: 'How accurate are water consumption estimates?',
    answer:
      'As accurate as your flow, duration, fill, and tariff inputs. Plumbing losses and mixing are simplified away.',
  },
  {
    question: 'How do I reduce hot-water costs?',
    answer:
      'Shorter showers, lower flow, lower setpoint, efficient heating, and fixing leaks usually help more than guessing.',
  },
  {
    question: 'Can I use local water and electricity prices?',
    answer: 'Yes—enter your water $/m³ and energy $/kWh (and gas $/fuel-kWh if needed).',
  },
  {
    question: 'What is the environmental impact of hot-water use?',
    answer:
      'This tool estimates heating CO₂e from purchased energy × an illustrative factor—not a full life-cycle footprint.',
  },
  {
    question: 'How do I convert gallons into liters?',
    answer: '1 US gallon = 3.785411784 liters.',
  },
  {
    question: 'Does the calculator work on mobile devices?',
    answer: 'Yes—the layout is responsive for phones and tablets.',
  },
];

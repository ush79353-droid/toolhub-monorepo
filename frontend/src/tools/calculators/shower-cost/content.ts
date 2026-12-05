import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Shower Cost Calculator?' },
  { id: 'how-much-water', label: 'How Much Water Does a Shower Use?' },
  { id: 'how-much-cost', label: 'How Much Does a Shower Cost?' },
  { id: 'duration', label: 'Average Shower Duration' },
  { id: 'flow', label: 'How Shower Flow Rate Works' },
  { id: 'heads', label: 'Standard vs Water-Saving Showerheads' },
  { id: 'water-formula', label: 'Water Consumption Formula' },
  { id: 'heat-formula', label: 'Shower Heating Energy Formula' },
  { id: 'hot-water', label: 'How Hot Water Heating Works' },
  { id: 'electric-gas', label: 'Electric vs Gas Water Heating' },
  { id: 'supply', label: 'Water Supply Costs' },
  { id: 'wastewater', label: 'Wastewater Charges' },
  { id: 'tariffs', label: 'How Utility Tariffs Affect Expenses' },
  { id: 'daily', label: 'Estimate Daily Shower Costs' },
  { id: 'monthly', label: 'Calculate Monthly Shower Costs' },
  { id: 'annual', label: 'Calculate Annual Shower Costs' },
  { id: 'measure-flow', label: 'How to Measure Shower Flow Rate' },
  { id: 'L-gal', label: 'Liters vs Gallons' },
  { id: 'duration-effect', label: 'How Duration Affects Usage' },
  { id: 'reduce', label: 'How to Reduce Shower Water Use' },
  { id: 'low-flow', label: 'How Water-Saving Showerheads Work' },
  { id: 'efficiency', label: 'Hot Water Energy Efficiency' },
  { id: 'household-ex', label: 'Household Shower Cost Examples' },
  { id: 'calc-ex', label: 'Shower Cost Calculation Examples' },
  { id: 'mistakes', label: 'Common Calculation Mistakes' },
  { id: 'conservation', label: 'Water Conservation Benefits' },
  { id: 'estimates', label: 'Understanding Shower Cost Estimates' },
  { id: 'limits', label: 'Limitations of the Calculator' },
  { id: 'sc-faq', label: 'Frequently Asked Questions' },
];

export const SC_FAQS: readonly FAQItem[] = [
  {
    question: 'How much does a shower cost?',
    answer:
      'Cost ≈ water + wastewater + heating energy for that shower’s volume. Enter your tariffs; illustrative defaults are not local rates.',
  },
  {
    question: 'How much does a 5-minute shower cost?',
    answer:
      'At 8 L/min → 40 L. Multiply by your $/L (or $/m³) and add heating for ΔT from inlet to shower temperature.',
  },
  {
    question: 'How much does a 10-minute shower cost?',
    answer:
      'At 8 L/min → 80 L. Example with $2.50/m³ water, $1/m³ wastewater, and electric heat will be higher than water alone.',
  },
  {
    question: 'How much does a 15-minute shower cost?',
    answer: 'At 8 L/min → 120 L; costs scale roughly linearly with minutes at fixed flow and ΔT.',
  },
  {
    question: 'How much does a 20-minute shower cost?',
    answer: 'At 8 L/min → 160 L—about twice a 10-minute shower under the same tariffs and temperatures.',
  },
  {
    question: 'How much water does a shower use?',
    answer: 'V = flow (L/min) × duration (min). Example: 8 × 10 = 80 L.',
  },
  {
    question: 'How many liters are used in a 10-minute shower?',
    answer: 'Depends on flow. At 8 L/min: 80 L. At 6 L/min: 60 L.',
  },
  {
    question: 'How many gallons are used in a 10-minute shower?',
    answer:
      'Convert liters ÷ 3.785411784. 80 L ≈ 21.1 US gallons.',
  },
  {
    question: 'How much does a daily shower cost per month?',
    answer:
      'Daily household cost × (365.2425/12) for an average month—or use weekly × ~4.35.',
  },
  {
    question: 'How much does showering cost per year?',
    answer: 'Daily household cost × 365.2425 under a constant habit model.',
  },
  {
    question: 'How much does a family of four spend on showers?',
    answer:
      'Per-shower cost × people × showers per person per day, then scale to month/year. Example: 4 people × 1 shower/day.',
  },
  {
    question: 'How do I calculate shower water usage?',
    answer: 'Liters = (L/min) × minutes. Household daily = liters × people × showers/day.',
  },
  {
    question: 'How do I calculate shower heating costs?',
    answer:
      'Thermal kWh ≈ V×4.186×ΔT/3600; purchased = thermal/η (or /COP). Cost = purchased × $/kWh.',
  },
  {
    question: 'How much energy is required to heat shower water?',
    answer:
      'For 80 L and 25°C rise at 100% efficiency ≈ 2.33 kWh thermal; real heaters need more purchased energy.',
  },
  {
    question: 'Do longer showers use more energy?',
    answer: 'Yes—more volume at the same ΔT means more thermal energy and usually more cost.',
  },
  {
    question: 'How does showerhead flow rate affect costs?',
    answer: 'Higher flow at the same duration uses more water and more heating energy.',
  },
  {
    question: 'What is a water-saving showerhead?',
    answer:
      'A fixture designed for lower flow while maintaining spray. Actual rates vary—measure yours.',
  },
  {
    question: 'How much water can a low-flow showerhead save?',
    answer:
      'Compare V_current − V_alt. Example: 8→6 L/min for 10 min saves 20 L per shower.',
  },
  {
    question: 'How can I reduce my shower water bill?',
    answer:
      'Shorter showers, lower flow, fix leaks, and verify tariffs; heating often rivals volumetric water charges.',
  },
  {
    question: 'Does hot water cost more than cold water?',
    answer:
      'You still pay for the volume; heating adds energy cost on top of supply/wastewater.',
  },
  {
    question: 'Are electric showers more expensive than gas-heated showers?',
    answer:
      'It depends on $/kWh-equivalent and efficiency/COP—not a universal rule. Enter both to compare.',
  },
  {
    question: 'How do I calculate water price per liter?',
    answer: 'Price per m³ ÷ 1000, or price per US gallon ÷ 3.785411784.',
  },
  {
    question: 'How do I convert gallons to liters?',
    answer: '1 US gallon = 3.785411784 liters.',
  },
  {
    question: 'How do wastewater charges affect shower costs?',
    answer:
      'Many utilities bill wastewater on volume. Enable the wastewater field when your bill includes it.',
  },
  {
    question: 'How accurate is a shower cost calculator?',
    answer:
      'As accurate as your flow, duration, tariffs, and heating assumptions. It ignores tank standby and tiered rates unless you model them.',
  },
  {
    question: 'Can reducing shower time save money?',
    answer: 'Usually yes—less volume and less heating for the same flow and ΔT.',
  },
  {
    question: 'How much water can I save with shorter showers?',
    answer: 'Saved liters ≈ flow × minutes reduced. Use the comparison mode for household annual totals.',
  },
  {
    question: 'What factors affect shower heating energy?',
    answer: 'Volume, inlet vs shower temperature, and heater efficiency or heat-pump COP.',
  },
  {
    question: 'How can I measure my shower flow rate?',
    answer:
      'Time how long a known bucket volume takes to fill, then L/min = liters ÷ minutes.',
  },
  {
    question: 'What is the average shower duration?',
    answer:
      'Often cited around 8–10 minutes, but habits vary widely—enter your typical time.',
  },
];

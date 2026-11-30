import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LED_SAVINGS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'What Is an LED Savings Calculator?' },
  { id: 'how-save', label: 'How Do LED Bulbs Save Electricity?' },
  { id: 'vs-inc', label: 'LED vs Incandescent Bulbs' },
  { id: 'vs-hal', label: 'LED vs Halogen Bulbs' },
  { id: 'vs-cfl', label: 'LED vs CFL Bulbs' },
  { id: 'wattage', label: 'Why Wattage Matters' },
  { id: 'lumens', label: 'Understanding Lumens and Brightness' },
  { id: 'energy', label: 'How to Calculate Electricity Consumption' },
  { id: 'led-cost', label: 'How to Calculate LED Electricity Costs' },
  { id: 'lifetime', label: 'Understanding Bulb Lifetime' },
  { id: 'replacements', label: 'Why Replacement Costs Matter' },
  { id: 'annual', label: 'Calculating Annual LED Savings' },
  { id: 'lifetime-save', label: 'Calculating Lifetime LED Savings' },
  { id: 'break-even', label: 'How to Calculate the Break-Even Point' },
  { id: 'how-many', label: 'How Many Bulbs Must Be Replaced?' },
  { id: 'save-elec', label: 'Saving Electricity With LED Lighting' },
  { id: 'ten-bulbs', label: 'How Much Can 10 LED Bulbs Save?' },
  { id: 'commercial', label: 'Commercial LED Lighting Savings' },
  { id: 'home', label: 'Home Lighting Cost Comparison' },
  { id: 'tariffs', label: 'Understanding Electricity Tariffs' },
  { id: 'how-to-use', label: 'How to Use the LED Savings Calculator' },
  { id: 'example', label: 'Practical LED Savings Example' },
  { id: 'choose', label: 'Choosing the Right LED Bulb' },
  { id: 'mistakes', label: 'Common Mistakes When Comparing Bulbs' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'led-savings-faq', label: 'Frequently Asked Questions' },
];

export const LED_SAVINGS_FAQS: readonly FAQItem[] = [
  {
    question: 'How much electricity does an LED bulb save?',
    answer:
      'Savings equal the difference in kWh: (W_regular − W_LED) × hours / 1000. Example: 60 W vs 10 W for 5 h saves 0.25 kWh per socket.',
  },
  {
    question: 'Are LED bulbs cheaper to run?',
    answer:
      'Usually yes when wattage is lower at similar brightness. Total ownership also includes purchase and replacements—run both sides in this calculator.',
  },
  {
    question: 'How much does a 10-watt LED cost per hour?',
    answer:
      'Hourly cost = (10/1000) × rate. At 30 /kWh that is 0.30 per hour of use.',
  },
  {
    question: 'How much does a 60-watt bulb cost per hour?',
    answer:
      'Hourly cost = 0.06 × rate. At 30 /kWh that is 1.80 per hour.',
  },
  {
    question: 'How much electricity can LED bulbs save annually?',
    answer:
      'Annual kWh ≈ daily kWh savings × 365. Multiply by your rate for annual money savings (electricity only).',
  },
  {
    question: 'How do I calculate LED savings?',
    answer:
      'Compare electricity + purchase/replacement for LED vs regular over the same usage hours, then subtract LED total from regular total.',
  },
  {
    question: 'How long do LED bulbs last?',
    answer:
      'Manufacturer lifetimes are estimates in hours. Enter the rated hours for your product—do not invent a universal LED lifespan.',
  },
  {
    question: 'Are LED bulbs worth the higher purchase price?',
    answer:
      'Often when electricity savings and fewer replacements recover the premium. Use break-even hours (simple and ownership-aware) to check.',
  },
  {
    question: 'How long does it take for LEDs to pay for themselves?',
    answer:
      'Simple model: (LED price − regular price) ÷ hourly electricity savings. Ownership model includes replacement cost jumps.',
  },
  {
    question: 'How many LED bulbs can I replace at once?',
    answer:
      'Enter any positive integer socket count. Energy and costs scale linearly with the number of identical sockets.',
  },
  {
    question: 'Do LED bulbs use less electricity than CFL bulbs?',
    answer:
      'Often, but not always—compare actual wattages (and lumens). Use the CFL preset only as an editable illustration.',
  },
  {
    question: 'How much does it cost to run an LED bulb all night?',
    answer:
      'Use hours/day ≈ overnight length × wattage/1000 × rate. Cap daily hours at 24 in this tool.',
  },
  {
    question: 'How much can 10 LED bulbs save?',
    answer:
      'Ten times the per-socket energy and money savings when all sockets share the same duty cycle and tariffs.',
  },
  {
    question: 'How do I calculate my lighting electricity bill?',
    answer:
      'Sum (W × hours / 1000 × rate) across fixtures, or use multi-bulb mode for identical lamps.',
  },
  {
    question: 'Does LED brightness depend on wattage?',
    answer:
      'Brightness is better described by lumens. Optional lumen fields compute lm/W efficacy; never equate watts alone with brightness.',
  },
  {
    question: 'What is the difference between watts and lumens?',
    answer:
      'Watts measure power draw; lumens measure light output. Efficacy = lumens ÷ watts.',
  },
  {
    question: 'How do I calculate bulb replacement costs?',
    answer:
      'Bulbs required = ceil(usage hours / lifetime) per socket (1 bulb if usage is 0). Replacements = purchased − 1 per socket.',
  },
  {
    question: 'Do LED bulbs reduce carbon emissions?',
    answer:
      'Only if your grid factor is nonzero and energy use falls. Enter kg CO₂e/kWh to estimate avoided emissions—results follow your factor.',
  },
  {
    question: 'Can LEDs reduce commercial lighting expenses?',
    answer:
      'Yes when many sockets run long hours. Scale with bulb count and confirm tariffs, including optional peak/off-peak weighting.',
  },
  {
    question: 'How much money can I save over five years?',
    answer:
      'Set the period to 5 years (365 days/year here). Savings = regular TCO − LED TCO including replacements over total usage hours.',
  },
];

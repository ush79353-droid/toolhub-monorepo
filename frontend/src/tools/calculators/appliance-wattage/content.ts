import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const APPLIANCE_WATTAGE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Appliance Wattage Calculator' },
  { id: 'what', label: 'What Is an Appliance Wattage Calculator?' },
  { id: 'wattage', label: 'What Is Wattage?' },
  { id: 'w-kw', label: 'Watts vs. Kilowatts' },
  { id: 'kwh', label: 'What Is a Kilowatt-Hour?' },
  { id: 'how-calc', label: 'How to Calculate Appliance Wattage' },
  { id: 'household', label: 'Household Appliance Electricity Consumption' },
  { id: 'daily', label: 'How to Calculate Daily Energy Consumption' },
  { id: 'monthly', label: 'How to Calculate Monthly Energy Consumption' },
  { id: 'bill', label: 'How to Estimate Your Electricity Bill' },
  { id: 'formula', label: 'Appliance Wattage Formula' },
  { id: 'fridge', label: 'How Much Electricity Does a Refrigerator Use?' },
  { id: 'washer', label: 'Washing Machine Power Consumption' },
  { id: 'ac', label: 'Air Conditioner Electricity Consumption' },
  { id: 'tv', label: 'Television Power Usage' },
  { id: 'fan', label: 'Electric Fan Power Consumption' },
  { id: 'microwave', label: 'Microwave Electricity Usage' },
  { id: 'chart', label: 'Appliance Wattage Chart' },
  { id: 'duty', label: 'Understanding Duty Cycles' },
  { id: 'standby', label: 'Standby Electricity Consumption' },
  { id: 'reduce', label: 'How to Reduce Household Electricity Usage' },
  { id: 'high-low', label: 'High-Wattage vs. Low-Wattage Appliances' },
  { id: 'tariff', label: 'Electricity Tariffs Explained' },
  { id: 'efficiency', label: 'Energy Efficiency and Appliance Ratings' },
  { id: 'examples', label: 'Worked Household Electricity Examples' },
  { id: 'mistakes', label: 'Common Appliance Wattage Calculation Mistakes' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'aw-faq', label: 'Frequently Asked Questions' },
];

export const APPLIANCE_WATTAGE_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate appliance wattage?',
    answer:
      'Read the nameplate watts (or amps × volts). Energy uses E(kWh)=P(W)×hours/1000, adjusted for quantity and duty cycle.',
  },
  {
    question: 'How many watts does a refrigerator use?',
    answer:
      'Many run near 100–200 W when the compressor is on; average draw is lower. This tool’s example uses 150 W with a 40% duty cycle.',
  },
  {
    question: 'How much electricity does a washing machine use?',
    answer:
      'Depends on cycle and heat settings. An illustrative preset here is 500 W — use your model’s rating or measured average.',
  },
  {
    question: 'How do I calculate kWh from watts?',
    answer: 'kWh = watts × hours ÷ 1000. Example: 1000 W for 1 hour = 1 kWh.',
  },
  {
    question: 'How much electricity does a 1,000 W appliance use?',
    answer:
      'At 100% duty: 1 kWh per hour of operation. For 3 hours/day × 30 days → 90 kWh/month.',
  },
  {
    question: 'How much does it cost to run a 100 W appliance?',
    answer:
      'At $0.12/kWh and 5 h/day × 30 days: 15 kWh → $1.80/month (100% duty).',
  },
  {
    question: 'How do I calculate monthly electricity usage?',
    answer:
      'Daily kWh × days used that month. Sum appliances for a household total.',
  },
  {
    question: 'How do I calculate my electricity bill?',
    answer:
      'Multiply monthly kWh by your energy rate and add fixed charges if any. Tiered/taxed bills will differ.',
  },
  {
    question: 'What is the difference between watts and kilowatt-hours?',
    answer:
      'Watts measure power (rate of energy use). Kilowatt-hours measure energy over time.',
  },
  {
    question: 'How many watts are in one kilowatt?',
    answer: '1 kW = 1,000 W.',
  },
  {
    question: 'How much energy does a ceiling fan use?',
    answer:
      'Often around 50–100 W. An illustrative preset here is 75 W — check your fan.',
  },
  {
    question: 'What is an appliance duty cycle?',
    answer:
      'The share of scheduled time the device actually draws the entered operating power (e.g. fridge compressor cycling).',
  },
  {
    question: 'How does operating time affect electricity cost?',
    answer:
      'Energy and cost scale roughly linearly with hours (and duty cycle) at a flat ¢/kWh rate.',
  },
  {
    question: 'How much electricity does a television consume?',
    answer:
      'Many TVs are near 50–150 W. Example: 100 W × 5 h × 30 days = 15 kWh/month.',
  },
  {
    question: 'How much electricity does an air conditioner consume?',
    answer:
      'Window/split units often draw ~1–2 kW while cooling. Use nameplate or measured average; duty cycles vary with climate.',
  },
  {
    question: 'How do I calculate total household wattage?',
    answer:
      'Sum (watts × quantity) for devices that may run together — that is simultaneous running power, not always meter demand.',
  },
  {
    question: 'Can I calculate multiple appliances together?',
    answer: 'Yes — add up to 10 appliance cards; totals and charts update live.',
  },
  {
    question: 'How does appliance quantity affect consumption?',
    answer: 'Quantity multiplies power and energy for identical units (e.g. two 75 W fans).',
  },
  {
    question: 'How can I reduce appliance electricity costs?',
    answer:
      'Shorter run times, lower duty, efficient appliances, and avoiding unnecessary standby loads.',
  },
  {
    question: 'Do appliances use electricity in standby mode?',
    answer:
      'Many do. Optional standby watts apply only to hours not counted as active operation.',
  },
  {
    question: 'What is average appliance power consumption?',
    answer:
      'Time-averaged watts over a cycle. Prefer average watts over peak if you already know them — then keep duty near 100%.',
  },
  {
    question: 'What is peak wattage?',
    answer:
      'Maximum instantaneous draw (startup or boost). Peak is not the same as average energy use.',
  },
  {
    question: 'What is the difference between rated power and measured power?',
    answer:
      'Rated is the manufacturer label; measured is what a meter shows in your home — measured is better for estimates.',
  },
  {
    question: 'How do I estimate annual electricity consumption?',
    answer:
      'This tool uses 12 × monthly kWh assuming the same monthly pattern year-round.',
  },
  {
    question: 'How do I calculate electricity cost per kWh?',
    answer:
      'Divide the energy portion of your bill by kWh used, or use the published tariff rate.',
  },
  {
    question: 'Can I use PKR for electricity costs?',
    answer:
      'Yes — pick PKR (or another supported currency) as a label and enter prices in that currency. No FX conversion.',
  },
  {
    question: 'How do I calculate electricity consumption for 30 days?',
    answer: 'Daily kWh × 30 (or set each appliance’s days/month to 30).',
  },
  {
    question: 'How do I calculate electricity consumption for one hour?',
    answer: 'kWh ≈ watts / 1000 for one hour at 100% duty.',
  },
  {
    question: 'Can I calculate power consumption using appliance labels?',
    answer:
      'Yes — start from the watt (or amp) label, then adjust hours and duty for real use.',
  },
  {
    question: 'Why is my real electricity bill different from the estimate?',
    answer:
      'Missing appliances, wrong hours/duty, tiered rates, taxes, fixed fees, and measurement error all create differences.',
  },
];

import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SINGLE_USAGE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Electricity Cost – Single Usage Calculator' },
  { id: 'what', label: 'What Is a Single Usage Electricity Cost Calculator?' },
  { id: 'how-calc', label: 'How to Calculate Electricity Cost' },
  { id: 'formula', label: 'Electricity Consumption Formula' },
  { id: 'cost-calc', label: 'How Electricity Cost Is Calculated' },
  { id: 'one-use', label: 'How to Calculate Cost for One Use' },
  { id: 'kwh', label: 'How to Calculate Energy Consumption in kWh' },
  { id: 'w-to-kw', label: 'How to Convert Watts Into Kilowatts' },
  { id: 'min-to-h', label: 'How to Convert Minutes Into Hours' },
  { id: 'appliance', label: 'Cost of Running an Appliance' },
  { id: 'per-min', label: 'Cost per Minute vs. per Hour' },
  { id: 'examples', label: 'Examples of Single-Session Usage' },
  { id: 'iron', label: 'Cost to Run an Electric Iron' },
  { id: 'kettle', label: 'Cost to Use an Electric Kettle' },
  { id: 'heater', label: 'Cost to Run a Heater for 30 Minutes' },
  { id: 'microwave', label: 'How Much Electricity Does a Microwave Use?' },
  { id: 'prices', label: 'Understanding Prices per kWh' },
  { id: 'power-energy', label: 'Difference Between Power and Energy' },
  { id: 'reduce', label: 'How to Reduce Electricity Consumption' },
  { id: 'how-to-use', label: 'How to Use This Calculator' },
  { id: 'vs-recurring', label: 'Single Usage vs. Recurring Costs' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'su-faq', label: 'Frequently Asked Questions' },
];

export const SINGLE_USAGE_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate electricity cost for one use?',
    answer:
      'Convert power to watts and time to hours, compute E = P×t/1000 (kWh), then C = E×R for your rate per kWh.',
  },
  {
    question: 'What is the electricity cost formula?',
    answer: 'C = P×t×R / 1000, with P in watts, t in hours, and R in currency per kWh.',
  },
  {
    question: 'How do I calculate energy consumption in kWh?',
    answer: 'kWh = (watts × hours) / 1000. Example: 1500 W × 0.5 h = 0.75 kWh.',
  },
  {
    question: 'How much does it cost to run a 1500 W appliance for 30 minutes?',
    answer:
      'At 50 currency/kWh: energy = 0.75 kWh and cost = 37.50. Your rate may differ.',
  },
  {
    question: 'How do I convert watts to kilowatts?',
    answer: 'Divide watts by 1000. 2000 W = 2 kW.',
  },
  {
    question: 'How do I convert minutes to hours?',
    answer: 'Divide minutes by 60. 30 minutes = 0.5 hours.',
  },
  {
    question: 'How much electricity does a 100 W bulb use in one hour?',
    answer: '0.1 kWh. At 50/kWh that costs 5 currency units.',
  },
  {
    question: 'How much electricity does an electric kettle consume?',
    answer:
      'Depends on wattage and boil time. Example: 2000 W for 5 minutes ≈ 0.167 kWh.',
  },
  {
    question: 'How much does it cost to use a microwave?',
    answer:
      'Enter the microwave wattage and run time with your kWh rate. A 1000 W unit for 10 minutes uses about 0.167 kWh.',
  },
  {
    question: 'How do I calculate electricity cost per minute?',
    answer:
      'Hourly cost = (W/1000)×R; per minute ≈ hourly cost / 60. Or run the session with t = 1 minute.',
  },
  {
    question: 'What is the difference between watts and watt-hours?',
    answer:
      'Watts measure power. Watt-hours measure energy (power × time). 100 W for 1 hour = 100 Wh = 0.1 kWh.',
  },
  {
    question: 'How can I calculate electricity cost using PKR?',
    answer:
      'Select PKR and enter your PKR/kWh rate. Amounts are labeled in PKR without FX conversion.',
  },
  {
    question: 'Can I use USD or EUR in this calculator?',
    answer:
      'Yes—choose USD, EUR, GBP, INR, or another supported currency and enter the matching rate.',
  },
  {
    question: 'Can I calculate power consumption from electricity cost?',
    answer:
      'Use reverse modes: from energy and time find power, or from cost and rate find energy first.',
  },
  {
    question: 'Can I calculate usage time from energy consumption?',
    answer: 'Yes—mode “Find time from energy & power”: t = 1000×E / P.',
  },
  {
    question: 'What happens if my electricity rate is zero?',
    answer:
      'Cost mode allows R = 0 and yields zero variable cost. Reverse modes that divide by R reject a zero rate.',
  },
  {
    question: 'Why might my actual electricity bill differ?',
    answer:
      'This tool prices one session. Bills add many loads, tiers, fees, taxes, and meter rounding.',
  },
  {
    question: 'Is 100 kWh per day a lot?',
    answer:
      'Yes for most homes—that would be continuous multi-kilowatt loads. Typical households use far less per day.',
  },
  {
    question: 'What appliances use the most electricity?',
    answer:
      'Heating, cooling, water heating, and high-watt cooking appliances usually dominate short sessions.',
  },
  {
    question: 'How can I lower the electricity cost of a single appliance?',
    answer:
      'Shorten run time, lower power settings when available, and avoid reheating empty loads.',
  },
];

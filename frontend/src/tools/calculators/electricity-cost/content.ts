import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ELECTRICITY_COST_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Electricity Cost Calculator' },
  { id: 'what', label: 'What Is an Electricity Cost Calculator?' },
  { id: 'how-works', label: 'How Does an Electricity Cost Calculator Work?' },
  { id: 'how-much', label: 'How Much Does Electricity Cost?' },
  { id: 'consumption', label: 'How to Calculate Electricity Consumption' },
  { id: 'cost', label: 'How to Calculate Electricity Cost' },
  { id: 'kwh', label: 'What Is a Kilowatt-Hour?' },
  { id: 'units', label: 'Watts vs. Kilowatts vs. Kilowatt-Hours' },
  { id: 'formula', label: 'Electricity Cost Formula' },
  { id: 'daily', label: 'How to Calculate Daily Electricity Cost' },
  { id: 'monthly', label: 'How to Calculate Monthly Electricity Cost' },
  { id: 'annual', label: 'How to Calculate Annual Electricity Cost' },
  { id: 'appliance', label: 'How to Calculate Appliance Running Costs' },
  { id: 'from-wattage', label: 'Electricity Usage From Wattage' },
  { id: 'w-to-kwh', label: 'How to Convert Watts to kWh' },
  { id: 'per-hour', label: 'Electricity Cost per Hour' },
  { id: 'estimate-bill', label: 'How to Estimate an Electricity Bill' },
  { id: 'tariffs', label: 'Understanding Electricity Tariffs' },
  { id: 'flat-tiered', label: 'Flat vs. Tiered Electricity Pricing' },
  { id: 'peak', label: 'Peak and Off-Peak Electricity Rates' },
  { id: 'standby', label: 'How to Calculate Standby Electricity Usage' },
  { id: 'reduce', label: 'How to Reduce Electricity Consumption' },
  { id: 'tips', label: 'Electricity-Saving Tips' },
  { id: 'compare', label: 'How to Compare Appliance Running Costs' },
  { id: 'charges', label: 'Understanding Electricity Bill Charges' },
  { id: 'how-to-use', label: 'How to Use the Electricity Cost Calculator' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'ec-faq', label: 'Frequently Asked Questions' },
];

export const ELECTRICITY_COST_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate electricity cost?',
    answer:
      'Convert power to watts and time to hours, compute energy E = P×t/1000 (kWh), then multiply by your rate per kWh. Optionally add fixed charges and tax.',
  },
  {
    question: 'What is the formula for electricity cost?',
    answer:
      'C = (P × t × R) / 1000, where P is watts, t is hours, and R is currency per kWh.',
  },
  {
    question: 'How much does 1 kWh cost?',
    answer:
      'It depends on your utility tariff and location. Enter your local rate in the calculator—rates here are illustrative inputs, not official prices.',
  },
  {
    question: 'How do I calculate watts into electricity cost?',
    answer:
      'Multiply watts by hours, divide by 1000 to get kWh, then multiply by the rate. Example: 100 W × 10 h × 50 / 1000 = 50 currency units.',
  },
  {
    question: 'How do I calculate daily electricity consumption?',
    answer:
      'Daily kWh ≈ (watts × hours used per day) / 1000. For continuous loads, use up to 24 hours.',
  },
  {
    question: 'How do I calculate monthly electricity cost?',
    answer:
      'Multiply daily energy cost by your billing-period days (often 30). Or sum appliance monthly energies and apply the tariff.',
  },
  {
    question: 'How do I calculate yearly electricity cost?',
    answer:
      'Multiply daily cost by 365 (this tool’s year assumption), or multiply a representative monthly bill by 12 when seasons vary.',
  },
  {
    question: 'How much electricity does a 100 W appliance use?',
    answer:
      'In 10 hours it uses 1 kWh. In 8 hours/day for 30 days it uses about 24 kWh.',
  },
  {
    question: 'How much electricity does a 1000 W heater use?',
    answer:
      '1 kWh per hour of operation. At 5 hours/day for 30 days ≈ 150 kWh.',
  },
  {
    question: 'How much does it cost to run an air conditioner?',
    answer:
      'Depends on wattage, hours, and rate. Example: 1500 W × 8 h × R/1000. Use the appliance preset as an editable starting point only.',
  },
  {
    question: 'How much electricity does a refrigerator use?',
    answer:
      'Fridges cycle on and off. Use average watts × 24 h × duty factor, or a measured kWh/day from an energy meter.',
  },
  {
    question: 'What is the difference between kW and kWh?',
    answer:
      'kW measures power (how fast energy is used). kWh measures energy (power × time). A 1 kW load running 1 hour uses 1 kWh.',
  },
  {
    question: 'How do I convert watts to kilowatt-hours?',
    answer: 'kWh = (watts × hours) / 1000.',
  },
  {
    question: 'How do I calculate electricity cost per hour?',
    answer: 'Hourly cost = (watts / 1000) × rate per kWh.',
  },
  {
    question: 'How do I calculate electricity usage for multiple appliances?',
    answer:
      'Use multi-appliance mode: enter each load’s power, quantity, and schedule, then sum energies and costs.',
  },
  {
    question: 'What is standby power consumption?',
    answer:
      'Energy used while a device is “off” but plugged in. Add standby watts and hours to capture vampire loads.',
  },
  {
    question: 'How do electricity tariffs work?',
    answer:
      'Utilities charge per kWh, sometimes with fixed fees, taxes, fuel adjustments, or time-based rates. Enter your bill components as optional charges.',
  },
  {
    question: 'What is a tiered electricity tariff?',
    answer:
      'Different rates for successive kWh bands. This calculator applies marginal (block) pricing—not all units at the top tier.',
  },
  {
    question: 'What is peak-hour electricity pricing?',
    answer:
      'Time-of-use tariffs charge more during peak hours and less off-peak. Split operating hours between peak and off-peak rates.',
  },
  {
    question: 'How can I reduce my electricity bill?',
    answer:
      'Lower hours of high-watt loads, improve efficiency, cut standby, shift flexible use to off-peak, and verify thermostat/setpoint habits.',
  },
  {
    question: 'How do I estimate electricity cost for 30 days?',
    answer:
      'Set billing days to 30 and enter daily operating hours; monthly cost ≈ daily cost × 30.',
  },
  {
    question: 'How much does an LED bulb cost to run?',
    answer:
      'Example: 10 W × 8 h/day × 30 days × 30 currency/kWh → 0.08 kWh/day and about 72 currency units per month.',
  },
  {
    question: 'Can I calculate electricity usage in PKR?',
    answer:
      'Yes—select PKR in the currency selector. Values are denomination labels only; amounts are not auto-converted from other currencies.',
  },
  {
    question: 'Can I use this calculator for USD or EUR?',
    answer:
      'Yes. Choose USD, EUR, GBP, INR, or another supported currency and enter the matching rate per kWh.',
  },
  {
    question: 'Why might my actual electricity bill differ from the estimate?',
    answer:
      'Meters, demand charges, seasonal rates, power factor, appliance cycling, and taxes can differ from simple watt×hour estimates.',
  },
];

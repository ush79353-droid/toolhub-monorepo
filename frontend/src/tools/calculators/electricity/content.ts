import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { APPLIANCE_PRESETS } from './types';

export const ELECTRICITY_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'el-units', label: 'Units of Electricity' },
  { id: 'el-btu', label: 'BTU and BTU/h' },
  { id: 'el-hp', label: 'Horsepower' },
  { id: 'el-ton', label: 'Ton of Refrigeration' },
  { id: 'el-table', label: 'Common Appliance Energy Use' },
  { id: 'el-tips', label: 'Energy Saving Tips' },
  { id: 'el-faq', label: 'FAQs' },
];

export const ENERGY_SAVING_TIPS: readonly string[] = [
  'Monitor electricity usage habits with a meter or utility portal.',
  'Unplug or switch off appliances when not in use where appropriate.',
  'Replace inefficient lighting with LED bulbs.',
  'Use programmable or smart thermostats where appropriate.',
  'Prefer energy-efficient appliances when replacing old equipment.',
  'Improve home insulation to reduce heating and cooling loads.',
  'Use air conditioning efficiently (setpoints, filters, shade).',
  'Reduce unnecessary standby / vampire power draw.',
  'Maintain appliances regularly so they run as designed.',
  'Schedule high-consumption appliances for off-peak times when tariffs allow.',
];

export const APPLIANCE_TABLE_GROUPS = [
  {
    title: 'Home appliances',
    rows: APPLIANCE_PRESETS.filter((p) => p.group === 'home'),
  },
  {
    title: 'Kitchen appliances',
    rows: APPLIANCE_PRESETS.filter((p) => p.group === 'kitchen'),
  },
  {
    title: 'Other appliances',
    rows: APPLIANCE_PRESETS.filter(
      (p) => p.group === 'other' && p.id !== 'custom',
    ),
  },
] as const;

export const ELECTRICITY_FAQS: readonly FAQItem[] = [
  {
    question: 'How is electricity cost calculated?',
    answer:
      'Effective watts = rated watts × capacity %. Energy (kWh) = effective watts × hours / 1000. Cost = kWh × price per kWh.',
  },
  {
    question: 'What does usage capacity % mean?',
    answer:
      'It scales rated power for partial load or duty cycle. 50% of a 1000 W appliance is treated as 500 W while running.',
  },
  {
    question: 'Why use a 30-day month?',
    answer:
      'Monthly estimates multiply average daily kWh by 30 for a simple planning figure. Bills may use calendar months or meter periods.',
  },
  {
    question: 'Are appliance wattages exact?',
    answer:
      'No. Listed ranges and defaults are approximate references. Always edit power to match your nameplate or measurement.',
  },
  {
    question: 'What is the difference between kW and kWh?',
    answer:
      'kW is power (rate). kWh is energy (power × time). Bills charge for energy in kWh.',
  },
];

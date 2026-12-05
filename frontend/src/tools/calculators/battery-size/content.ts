import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'bs-discharge',
    label: 'How do I calculate the discharging time of a battery?',
  },
  {
    id: 'bs-lead',
    label: 'How do I measure a lead-acid battery capacity?',
  },
  {
    id: 'bs-li',
    label:
      'How do I check the capacity of a lithium-ion battery after use?',
  },
  { id: 'bs-use', label: 'How to use battery size calculator?' },
  { id: 'bs-faq', label: 'FAQs' },
];

export const BS_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the difference between ampere and ampere-hour?',
    answer:
      'An ampere (A) measures electric current—how fast charge flows. An ampere-hour (Ah) measures capacity—how much charge a battery can deliver over time (1 A for 1 hour ≈ 1 Ah at rated conditions).',
  },
  {
    question: 'What is battery reserve capacity?',
    answer:
      'Reserve is the charge you intentionally leave unused (Q%). Usable discharge = 100 − Q. A 20% reserve means you plan to use only 80% of the nominal pack so the battery is not flattened.',
  },
  {
    question: 'How do I calculate the battery size for inverters?',
    answer:
      'Convert AC load to DC battery current: roughly I ≈ P_load / (V_batt × η_inverter). Then Bn = (100 × I × t) / (100 − Q). Example: 1000 W AC, 12 V, 90% inverter, 5 h, 20% reserve → I ≈ 92.6 A → Bn ≈ 578.7 Ah. Always check inverter and battery manuals.',
  },
  {
    question: 'How do I calculate lithium-ion battery size for a varying load?',
    answer:
      'Use average current over the duty cycle, or total energy (Wh) ÷ voltage to get Ah, then apply reserve: Bn = Ah_used × 100 / (100 − Q). Peaks matter for BMS current limits even if average Ah is modest.',
  },
  {
    question:
      'How long will a 100 Ah battery run an appliance that requires 1000 W?',
    answer:
      'Depends on voltage, usable %, and inverter efficiency. Example assumptions: 12 V, 80% usable (20% reserve), 90% inverter → DC power ≈ 1111 W → I ≈ 92.6 A → t ≈ 100×0.8/92.6 ≈ 0.86 h (~52 min). Different V or η changes the answer.',
  },
  {
    question: 'How do I calculate the charging time of a battery?',
    answer:
      'Approximate t ≈ (Ah to restore) / (charger A × efficiency). Real chargers use CC/CV and taper near full. See the Battery Charge Time Calculator for a dedicated estimate.',
  },
];

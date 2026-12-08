import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const OHMS_LAW_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ohm-law', label: "Ohm's Law" },
  { id: 'ohm-power', label: 'Electrical Power' },
  { id: 'ohm-wheel', label: "Ohm's Law Formula Wheel" },
  { id: 'ohm-vars', label: 'Voltage, Current, Resistance and Power' },
  { id: 'ohm-faq', label: 'FAQs' },
];

export const OHMS_LAW_FAQS: readonly FAQItem[] = [
  {
    question: "What is Ohm's Law?",
    answer:
      'For a conductor at constant temperature, current is proportional to voltage: V = I × R. Power relates as P = V × I.',
  },
  {
    question: 'How many values do I need to enter?',
    answer:
      'Enter exactly two of voltage, current, resistance, and power. The calculator solves the other two.',
  },
  {
    question: 'Example: 110 V and 0.2 A?',
    answer: 'R = V/I = 550 Ω and P = V×I = 22 W.',
  },
  {
    question: 'Can resistance be zero?',
    answer:
      'No for this passive resistive solver. Zero resistance makes several formulas undefined or non-physical here.',
  },
  {
    question: 'Do units matter?',
    answer:
      'Yes. Values are converted to volts, amperes, ohms, and watts before solving, then shown in your selected units.',
  },
  {
    question: 'Where is the Resistor Calculator?',
    answer:
      'Use the Related section or open /tools/resistor-calculator for color-code, series, parallel, and conductor tools.',
  },
];

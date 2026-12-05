import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PIA_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'pia-basics',
    label: 'Attenuator basics and the Pi attenuator formula',
  },
  { id: 'pia-equal', label: 'Pi attenuator with equal impedances' },
  { id: 'pia-unequal', label: 'Pi attenuator with unequal impedances' },
  {
    id: 'pia-use',
    label: 'How to use this Pi attenuator calculator',
  },
  {
    id: 'pia-40db',
    label: 'Using the Pi attenuator formula to calculate a 40 dB attenuator',
  },
  { id: 'pia-apps', label: 'Applications of attenuators' },
  {
    id: 'pia-related',
    label: 'Beyond Pi pad calculator: other helpful electronics tools',
  },
];

export const PIA_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a Pi attenuator?',
    answer:
      'A three-resistor network shaped like π: two shunt resistors to ground (R1, R3) and one series resistor (R2). It reduces signal level while presenting controlled impedances at both ports.',
  },
  {
    question: 'What is the difference between voltage and power attenuation?',
    answer:
      'Voltage ratio K = 10^(A_dB/20). Power ratio = 10^(A_dB/10) = K². A 20 dB pad has K=10 and power ratio 100.',
  },
  {
    question: 'When should I use equal vs unequal impedance mode?',
    answer:
      'Use equal when source and load share one Z₀ (typical 50 Ω RF). Use unequal when ZS ≠ ZL and you still need a matched resistive pad with specified attenuation.',
  },
  {
    question: 'Why can unequal pads reject low attenuation?',
    answer:
      'Matching ZS to ZL with only positive resistors requires a minimum attenuation that grows with the impedance ratio. Increase A_dB or reduce the Z mismatch.',
  },
  {
    question: 'How are R1, R2, and R3 oriented?',
    answer:
      'R1 is the input shunt, R2 is the series arm, R3 is the output shunt. Do not swap them—matching and attenuation depend on order.',
  },
  {
    question: 'How does the calculator verify the design?',
    answer:
      'It builds the ABCD cascade shunt(R1)·series(R2)·shunt(R3), checks Zin≈ZS and Zout≈ZL, and confirms port voltage attenuation matches A_dB.',
  },
];

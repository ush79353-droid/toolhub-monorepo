import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LM_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'lm-what', label: 'What is a LM317?' },
  {
    id: 'lm-adjust',
    label: 'How to adjust LM317 voltage regulator output voltage?',
  },
  { id: 'lm-use', label: 'How to use the LM317 calculator?' },
  { id: 'lm-apps', label: 'Applications of LM317' },
  { id: 'lm-practical', label: 'Practical design considerations' },
  { id: 'lm-faq', label: 'FAQs' },
];

export const LM_FAQS: readonly FAQItem[] = [
  {
    question: 'How does LM317 work?',
    answer:
      'The LM317 is a three-terminal adjustable positive regulator. An external divider between OUT and ADJ (R1) and ADJ to ground (R2) sets Vout ≈ Vref·(1+R2/R1) + Iadj·R2, with Vref nominally 1.25 V across R1.',
  },
  {
    question: 'What is the LM317 used for?',
    answer:
      'Adjustable bench and desktop supplies, regulated rails in hobby and lab gear, and related positive-voltage regulation tasks. Always size for current, dissipation, and datasheet limits.',
  },
  {
    question: 'What is the maximum input voltage of an LM317?',
    answer:
      'Limits are part- and manufacturer-specific. Many devices constrain the input–output differential (often on the order of tens of volts absolute maximum). Treat datasheet absolute maximums separately from recommended operating conditions.',
  },
  {
    question: 'What is the output voltage formula of LM317?',
    answer:
      'Full equation: Vout = Vref × (1 + R2/R1) + Iadj × R2. Ideal approximation ignores Iadj: Vout = Vref × (1 + R2/R1).',
  },
  {
    question: 'What is the value of the LM317 reference voltage?',
    answer:
      'Nominally 1.25 V between OUT and ADJ, with a datasheet tolerance band. This calculator defaults to 1.25 V and lets you edit Vref.',
  },
  {
    question: 'Why is a 240 Ω resistor commonly used as R1?',
    answer:
      'A ~240 Ω R1 is a common textbook choice that helps meet minimum load current through the divider while keeping divider current much larger than Iadj, improving accuracy of the ideal formula.',
  },
  {
    question: 'How do I calculate R2 for a desired output voltage?',
    answer:
      'Full: R2 = (Vtarget − Vref) / (Vref/R1 + Iadj). Ideal: R2 = R1 × (Vtarget/Vref − 1). Use Calculate required R2 mode.',
  },
  {
    question: 'Can LM317 provide a 5 V output?',
    answer:
      'Yes with suitable R1/R2 (e.g. ideal 240 Ω / 720 Ω → 5.00 V) and Vin high enough for dropout at your load current.',
  },
  {
    question: 'Does LM317 require a heat sink?',
    answer:
      'When (Vin−Vout)×Iload dissipation exceeds the package thermal capability, a heat sink (or lower drop/current) is required. Check θJA/θJC in the datasheet.',
  },
  {
    question: 'What happens if the input voltage is too low?',
    answer:
      'If Vin−Vout falls below the dropout needed for the load, the device leaves regulation and Vout collapses toward Vin minus residual drop.',
  },
  {
    question: 'Can LM317 be used as a constant-current regulator?',
    answer:
      'Yes in a different topology (sense resistor from OUT to ADJ, load from ADJ). That current-source mode is separate from this voltage-divider calculator.',
  },
];

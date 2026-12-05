import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const OA_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'oa-what', label: 'What is an op-amp?' },
  { id: 'oa-gain', label: 'Gain of an op-amp' },
  { id: 'oa-types', label: 'Types of op-amp configuration' },
  { id: 'oa-find', label: 'How to find the gain of an op-amp?' },
  { id: 'oa-use', label: 'How to use the calculator' },
  { id: 'oa-apps', label: 'Applications' },
  { id: 'oa-faq', label: 'FAQs' },
];

export const OA_FAQS: readonly FAQItem[] = [
  {
    question: 'What are the characteristics of an ideal op-amp?',
    answer:
      'Ideal models assume infinite input impedance, zero output impedance, infinite open-loop gain, and infinite bandwidth. Real parts only approximate these limits.',
  },
  {
    question: 'What are op-amps used for?',
    answer:
      'Amplification, filtering, summing/differencing, integration, sensor conditioning, and many other analog signal-processing roles.',
  },
  {
    question: 'What is thermal drift in an op-amp?',
    answer:
      'Temperature changes can shift input offset voltage and bias currents, causing the output to wander. Precision designs use low-drift parts and careful layout.',
  },
  {
    question: 'What is voltage gain?',
    answer:
      'Voltage gain Av = Vout / Vin. Closed-loop gain for the basic resistor networks is set by Rf and Rin as shown in this calculator.',
  },
  {
    question: 'What is an inverting amplifier?',
    answer:
      'The signal enters the inverting (−) input through Rin with Rf feedback. Ideal gain Av = −Rf/Rin and the output is phase-inverted 180°.',
  },
  {
    question: 'What is a non-inverting amplifier?',
    answer:
      'The signal enters the non-inverting (+) input. Feedback divides the output onto the inverting input. Ideal gain Av = 1 + Rf/Rin, same phase as the input.',
  },
  {
    question: 'Why is inverting gain negative?',
    answer:
      'The negative sign encodes the 180° phase inversion between Vin and Vout for the inverting topology—not that energy is lost.',
  },
  {
    question: 'Why is non-inverting gain positive?',
    answer:
      'Output stays in phase with the input; the formula 1 + Rf/Rin is therefore positive for nonnegative resistances.',
  },
  {
    question: 'What is the difference between Rin and Rf?',
    answer:
      'Rin is the input (or grounded) resistor in the feedback network; Rf is the feedback resistor from output toward the inverting node. Their ratio sets closed-loop gain.',
  },
  {
    question: 'Can an op-amp have a gain below one?',
    answer:
      'Inverting |Av| can be less than 1 when Rf < Rin. Basic non-inverting gain is ≥ 1. Attenuators use other networks.',
  },
  {
    question: 'What determines the maximum output voltage?',
    answer:
      'Supply rails and the op-amp’s output swing limits—not the resistor ratio alone. Clipping occurs when Av·Vin exceeds available headroom.',
  },
  {
    question: 'How do resistance units affect the gain calculation?',
    answer:
      'Only the ratio Rf/Rin matters. Convert both values to ohms (or keep consistent units) before dividing—this tool normalizes Ω/kΩ/MΩ automatically.',
  },
  {
    question: 'What is the difference between ideal and practical op-amps?',
    answer:
      'Ideal models ignore offset, finite bandwidth, slew rate, noise, and loading. Practical designs must account for those limits and the datasheet.',
  },
];

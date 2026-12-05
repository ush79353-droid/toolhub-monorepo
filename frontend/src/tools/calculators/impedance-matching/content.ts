import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const IM_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'im-meaning', label: 'The meaning of impedance matching' },
  {
    id: 'im-topologies',
    label: 'Three basic impedance matching topologies',
  },
  { id: 'im-l', label: 'L-match circuit' },
  { id: 'im-pi', label: 'Pi-match circuit' },
  { id: 'im-t', label: 'T-match circuit' },
  {
    id: 'im-use',
    label: 'How to use this impedance matching calculator',
  },
  { id: 'im-results', label: 'Understanding the results' },
  { id: 'im-freq', label: 'Frequency response' },
  { id: 'im-faq', label: 'FAQs' },
];

export const IM_FAQS: readonly FAQItem[] = [
  {
    question: 'What is impedance matching?',
    answer:
      'Impedance matching designs a network so a source delivers power efficiently into a load—ideally a conjugate match (Zin = Zs*). It reduces reflections in RF systems and supports maximum power transfer under the usual linear, fixed-impedance assumptions.',
  },
  {
    question: 'What are L-match, Pi-match, and T-match circuits?',
    answer:
      'L-match uses two reactances (series + shunt). Pi-match uses shunt–series–shunt. T-match uses series–shunt–series. Pi and T allow a chosen loaded Q above the L-section minimum; L-match Q is fixed by the resistance ratio.',
  },
  {
    question: 'How do I calculate impedance matching?',
    answer:
      'Enter Zs = Rs+jXs, ZL = RL+jXL, frequency, topology, and Q (for Pi/T). The solver finds reactances, converts them to L/C at f, then verifies Zin at the design frequency.',
  },
  {
    question: 'What is the Q factor in impedance matching?',
    answer:
      'Network Q sets stored energy vs dissipation and strongly affects bandwidth and component sizes. Higher Q narrows bandwidth and can increase circulating currents. For L-match, Q = √(Rhigh/Rlow − 1).',
  },
  {
    question: 'What is the difference between Pi-match and T-match?',
    answer:
      'Pi places shunt elements at both ports with a series bridge; T places series elements at both ports with a shunt. Both can realize the same resistance ratios at a chosen Q, but parasitics and DC paths differ.',
  },
  {
    question: 'Why is impedance matching important in RF circuits?',
    answer:
      'Mismatches cause reflections, standing waves, and lost delivered power. Matching improves transfer between amplifiers, antennas, filters, and transmission lines near the design frequency.',
  },
  {
    question: 'Can impedance matching increase power transfer?',
    answer:
      'For a fixed available source and a passive load, conjugate matching maximizes power delivered to that load under linear circuit theory. It does not create energy; it reduces mismatch loss.',
  },
  {
    question: 'How does frequency affect impedance matching?',
    answer:
      'XL = 2πfL and XC = 1/(2πfC). Away from the design frequency, reactances change and Zin drifts—visible on the frequency-sweep plot as bandwidth limits.',
  },
  {
    question: 'What happens if source and load impedances are different?',
    answer:
      'A matching network transforms the load so the source sees a nearer target impedance (often conj(Zs)). Without it, reflections and reduced delivered power are typical in RF links.',
  },
  {
    question: 'Can an impedance matching circuit pass DC current?',
    answer:
      'Yes when the topology provides a conductive path (e.g., series inductors). Series capacitors block DC. This calculator’s Pass/Block modes select low-pass vs high-pass reactance polarity for that ideal behavior.',
  },
  {
    question: 'What is the difference between resistance and reactance?',
    answer:
      'Resistance R dissipates energy (real part). Reactance X stores energy in L/C (imaginary part). Impedance Z = R + jX combines both.',
  },
  {
    question: 'How do I select between L, Pi, and T matching networks?',
    answer:
      'Use L when Qmin is acceptable and two parts suffice. Choose Pi or T when you need higher Q, harmonic filtering shape, or a specific series/shunt arrangement for DC or layout constraints.',
  },
];

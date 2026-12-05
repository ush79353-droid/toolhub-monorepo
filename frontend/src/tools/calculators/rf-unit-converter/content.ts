import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RF_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'rf-basics',
    label: "Basics: Ohm's law and electrical power",
  },
  {
    id: 'rf-acdc',
    label: 'Alternate Current vs. Direct Current: AC/DC',
  },
  { id: 'rf-use', label: 'How to use the RF Unit Converter' },
  { id: 'rf-voltage', label: 'Voltage conversion' },
  { id: 'rf-power', label: 'Power conversion' },
  { id: 'rf-db', label: 'Understanding dBm and dBW' },
  { id: 'rf-z', label: 'Impedance in RF systems' },
  { id: 'rf-examples', label: 'Worked examples' },
  { id: 'rf-related', label: 'More tools for your project' },
  { id: 'rf-faq', label: 'FAQs' },
];

export const RF_FAQS: readonly FAQItem[] = [
  {
    question: 'What is an RF unit converter?',
    answer:
      'A tool that converts between RF voltage representations, impedance units, linear power, and logarithmic power (dBm/dBW) for a given load.',
  },
  {
    question: 'What is dBm?',
    answer: 'Decibels relative to 1 mW: 0 dBm = 1 mW. dBm = 10·log10(PmW).',
  },
  {
    question: 'What is dBW?',
    answer: 'Decibels relative to 1 W: 0 dBW = 1 W. dBm = dBW + 30.',
  },
  {
    question: 'How do you convert watts to dBm?',
    answer: 'dBm = 10·log10(W × 1000). Example: 0.02 W → ≈13.01 dBm.',
  },
  {
    question: 'How do you convert dBm to watts?',
    answer: 'W = 10^(dBm/10) / 1000.',
  },
  {
    question: 'What is the difference between RMS and peak voltage?',
    answer:
      'For a sinusoid, Vpeak = Vrms·√2 and Vpp = 2·Vpeak. Power uses Vrms.',
  },
  {
    question: 'How do you calculate electrical power?',
    answer:
      'For a resistive load, P = Vrms²/R = Vrms·I = I²·R.',
  },
  {
    question: 'What is a 50-ohm impedance?',
    answer:
      'A common RF characteristic impedance for coax and instruments. 75 Ω is common in video/CATV.',
  },
  {
    question: 'How do you calculate current from voltage and impedance?',
    answer: 'I = Vrms / Z for a real resistance Z.',
  },
  {
    question: 'What is the relationship between dBm and dBW?',
    answer: 'dBm = dBW + 30 (because 1 W = 1000 mW).',
  },
  {
    question: 'Why is RMS voltage used for power calculations?',
    answer:
      'RMS equals the DC voltage that would deliver the same average power into the same resistance.',
  },
  {
    question: 'Can this calculator convert milliwatts to watts?',
    answer: 'Yes—switch the power display unit among W, mW, µW, nW, kW, dBm, dBW.',
  },
];

import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  attenuationDbToThdPercent,
  formatDb,
  formatThdPercent,
  thdPercentToAttenuationDb,
} from './calculation';

export const THD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'thd-what', label: 'What is total harmonic distortion?' },
  { id: 'thd-why', label: 'Why is total harmonic distortion important?' },
  { id: 'thd-calc', label: 'Total harmonic distortion calculation' },
  { id: 'thd-faq', label: 'FAQs' },
];

const ex1Db = formatDb(thdPercentToAttenuationDb(1));
const ex2Thd = formatThdPercent(attenuationDbToThdPercent(-60));

export const THD_FAQS: readonly FAQItem[] = [
  {
    question: 'What does THD mean?',
    answer:
      'Total harmonic distortion quantifies how much of a signal’s energy sits in harmonic overtones relative to the fundamental. Lower THD means a cleaner sinusoidal (or intended) waveform at the measurement conditions used.',
  },
  {
    question: 'How does this calculator relate THD % to dB?',
    answer: `It uses the amplitude-ratio conversion A_dB = 20·log₁₀(THD/100). For example, 1% THD ↔ ${ex1Db} dB, and −60 dB ↔ ${ex2Thd}%.`,
  },
  {
    question: 'Why use 20·log₁₀ instead of 10·log₁₀?',
    answer:
      'THD is expressed as a voltage (amplitude) ratio of harmonic content to the fundamental. Amplitude ratios use 20·log₁₀; power ratios use 10·log₁₀. Mixing them would mis-scale the result by a factor of two in dB.',
  },
  {
    question: 'What happens at 0% THD?',
    answer:
      'log₁₀(0) is undefined (−∞). The calculator shows a zero-distortion state and leaves the dB field blank instead of printing Infinity.',
  },
  {
    question: 'Is this the same as measuring THD from harmonics?',
    answer:
      'No. Lab THD is usually 100 × √(V₂²+V₃²+…)/V₁ from measured RMS harmonics. This tool only converts an existing THD percentage to/from its equivalent amplitude attenuation in dB.',
  },
  {
    question: 'What is the difference between THD and THD+N?',
    answer:
      'THD includes harmonic components only. THD+N also folds in noise (and sometimes other residuals) within the measurement bandwidth, so THD+N is typically higher than THD for the same device.',
  },
  {
    question: 'Does lower THD always mean better sound?',
    answer:
      'Not by itself. Perceived quality also depends on spectrum shape, level, bandwidth, load, and psychoacoustics. Use THD as one specification among many.',
  },
  {
    question: 'Can attenuation be positive?',
    answer:
      'Yes mathematically. Positive A_dB means THD > 100% (harmonic RMS larger than the fundamental in the amplitude-ratio sense). Most audio gear quotes much smaller THD with negative attenuation figures.',
  },
];

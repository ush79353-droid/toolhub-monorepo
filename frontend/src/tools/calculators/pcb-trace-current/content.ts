import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PTC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'ptc-why',
    label: 'How much current can a PCB trace carry, and why does it matter?',
  },
  { id: 'ptc-use', label: 'How to use the PCB trace current calculator' },
  {
    id: 'ptc-more',
    label: 'More than just a PCB trace current capacity calculator',
  },
  { id: 'ptc-faq', label: 'FAQs' },
];

export const PTC_FAQS: readonly FAQItem[] = [
  {
    question: 'How much current can a PCB trace carry?',
    answer:
      'It depends on copper cross-section, allowed temperature rise, and whether the copper is internal or external. IPC-2221 gives an empirical estimate I = k·ΔT^0.44·A^0.725 with A in mil².',
  },
  {
    question: 'Does PCB trace width affect current capacity?',
    answer:
      'Yes—wider traces increase area A and therefore allowable current for the same ΔT and copper weight.',
  },
  {
    question: 'Does copper thickness affect current capacity?',
    answer:
      'Yes—thicker copper (e.g. 2 oz vs 1 oz) increases A and raises Imax under the same model.',
  },
  {
    question: 'What is the difference between internal and external traces?',
    answer:
      'External copper cools better to air; IPC-2221 uses k=0.048 externally vs k=0.024 internally, so outer traces can carry roughly twice the current for the same A and ΔT.',
  },
  {
    question: 'What is the IPC-2221 formula?',
    answer:
      'I = k × ΔT^0.44 × A^0.725, with A in square mils. It is an empirical chart fit—not a full thermal simulation (see also IPC-2152 for newer guidance).',
  },
  {
    question: 'How does temperature rise affect current capacity?',
    answer:
      'Higher permitted ΔT raises I roughly with ΔT^0.44. Operating temperature is approximately ambient + ΔT.',
  },
  {
    question: 'What is PCB trace cross-sectional area?',
    answer:
      'A = width × thickness of the copper rectangle (idealized). Convert to mil² before applying IPC-2221.',
  },
  {
    question: 'How do I calculate PCB trace resistance?',
    answer:
      'R = ρ(T)·L / A with SI units. This calculator temperature-corrects ρ from 20 °C using α when length is provided.',
  },
  {
    question: 'How do I calculate voltage drop across a PCB trace?',
    answer:
      'V = I × R using the allowable (or operating) current and the DC resistance of the trace length.',
  },
  {
    question: 'What is the relationship between current and power dissipation?',
    answer:
      'P = I²·R for DC. Higher current or resistance increases heating that drives the temperature rise the capacity model targets.',
  },
];

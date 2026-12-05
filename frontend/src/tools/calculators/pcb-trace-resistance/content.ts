import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PTR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'ptr-eq',
    label: "PCB trace resistance equation — Ohm's law made practical",
  },
  { id: 'ptr-use', label: 'How to use the PCB trace resistance calculator' },
  {
    id: 'ptr-vd',
    label: 'PCB trace voltage drop calculator — the hidden feature',
  },
  {
    id: 'ptr-temp',
    label: 'How temperature affects PCB trace resistance',
  },
  { id: 'ptr-faq', label: 'FAQs' },
];

export const PTR_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate PCB trace resistance?',
    answer:
      'Use R = ρL/A with A = W×T in SI units. Apply ρ(T)=ρ₀[1+α(T−T₀)] when temperature differs from the resistivity reference.',
  },
  {
    question: 'What is the resistance of a copper PCB trace?',
    answer:
      'It depends on width, thickness, length, and temperature. Typical 1 oz copper (≈35 µm) traces are milliohms to ohms for short runs—compute from geometry rather than guessing.',
  },
  {
    question: 'Does PCB trace width affect resistance?',
    answer:
      'Yes—wider traces increase area A and lower R proportionally (ideal rectangle).',
  },
  {
    question: 'Does copper thickness affect resistance?',
    answer:
      'Yes—thicker copper (e.g. 2 oz vs 1 oz) increases A and decreases R.',
  },
  {
    question: 'How does trace length affect resistance?',
    answer:
      'R scales linearly with length: doubling L doubles R if W, T, and ρ are fixed.',
  },
  {
    question: 'What is copper resistivity?',
    answer:
      'ρ is the material property linking geometry to resistance. Common reference: ≈1.724×10⁻⁸ Ω·m at 20 °C for bulk copper.',
  },
  {
    question: 'How does temperature affect copper resistance?',
    answer:
      'Copper resistance rises with temperature. α≈0.00393 /°C near 20 °C is a typical temperature coefficient.',
  },
  {
    question: 'How do I calculate voltage drop across a PCB trace?',
    answer:
      'V = I×R using the temperature-corrected resistance and the actual load current. Enter current in the voltage-drop section.',
  },
  {
    question: 'How do I calculate PCB trace power dissipation?',
    answer:
      'P = I²R. Higher current or resistance increases heating along the trace.',
  },
  {
    question: 'What is the relationship between PCB trace resistance and current?',
    answer:
      'For a given current, voltage drop and heating scale with R. Lower R (wider/thicker/shorter copper) improves PDN voltage delivery.',
  },
];

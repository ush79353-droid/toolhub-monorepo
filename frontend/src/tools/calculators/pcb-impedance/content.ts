import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PCB_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'pcb-how',
    label: "Omni's PCB Impedance Calculator: how to use it",
  },
  { id: 'pcb-design', label: 'PCB design in your project' },
  {
    id: 'pcb-types',
    label: 'PCB conductor types and impedance calculations',
  },
  { id: 'pcb-faq', label: 'FAQs' },
];

export const PCB_FAQS: readonly FAQItem[] = [
  {
    question: 'What is PCB impedance?',
    answer:
      'Characteristic impedance Z₀ is the ratio of voltage to current for a wave on a PCB transmission line. It depends on geometry and dielectrics—not on trace length for a uniform line.',
  },
  {
    question: 'Why is controlled impedance important in PCB design?',
    answer:
      'Mismatches cause reflections that distort edges, raise EMI, and hurt timing on high-speed and RF nets. Matching Z₀ to the driver/receiver and cable reduces those effects.',
  },
  {
    question: 'What affects PCB trace impedance?',
    answer:
      'Trace width and thickness, dielectric height(s), εr, soldermask, coupling spacing for pairs, and whether the structure is microstrip or stripline.',
  },
  {
    question: 'What is microstrip impedance?',
    answer:
      'A signal conductor on an outer layer over a ground plane, with dielectric below and usually air/soldermask above. Fields partially travel in air, so εeff < εr.',
  },
  {
    question: 'What is stripline impedance?',
    answer:
      'A signal conductor between two reference planes inside the stack-up. Fields are mostly in the dielectric, so εeff ≈ εr for homogeneous boards.',
  },
  {
    question: 'What is effective dielectric constant?',
    answer:
      'εeff is a weighted dielectric “seen” by the propagating mode. It sets delay and appears under the square root in Z₀ formulas.',
  },
  {
    question: 'What is the difference between microstrip and stripline?',
    answer:
      'Microstrip is open to air on one side; stripline is buried between planes. Stripline is typically quieter for EMI but needs inner-layer routing.',
  },
  {
    question: 'How does PCB trace width affect impedance?',
    answer:
      'Wider traces lower Z₀ (more capacitance to the reference). Narrower traces raise Z₀.',
  },
  {
    question: 'Does copper thickness affect impedance?',
    answer:
      'Yes—thicker copper slightly changes the effective width and edge fields. This calculator’s Weff option applies a finite-thickness correction where applicable.',
  },
  {
    question: 'What is differential impedance?',
    answer:
      'For a coupled pair, Zdiff ≈ 2·Zodd. It is the impedance seen by equal-and-opposite signals on the two traces.',
  },
  {
    question: 'How does dielectric constant affect PCB impedance?',
    answer:
      'Higher εr increases capacitance and lowers Z₀ roughly with 1/√ε. Materials like FR-4 (~4–4.5) vs Rogers differ strongly.',
  },
  {
    question: 'What is effective signal width?',
    answer:
      'An adjusted width that accounts for finite copper thickness so the zero-thickness Z₀ formulas remain useful.',
  },
  {
    question: 'When should impedance be controlled?',
    answer:
      'Whenever rise times are fast relative to interconnect delay—USB, PCIe, DDR, RF, and similar—or whenever the stack-up fab notes call out controlled impedance.',
  },
];

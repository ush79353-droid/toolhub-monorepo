import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const XT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'xt-what',
    label: 'What is crosstalk? Understanding the concept',
  },
  {
    id: 'xt-def',
    label: "Crosstalk definition — let's get technical",
  },
  {
    id: 'xt-use',
    label:
      'How to use the crosstalk calculator — A.K.A. getting those sweet crosstalk solutions',
  },
  { id: 'xt-faq', label: 'FAQs' },
];

export const XT_FAQS: readonly FAQItem[] = [
  {
    question: 'What is crosstalk in electronics?',
    answer:
      'Unwanted electromagnetic coupling that lets a signal on an aggressor conductor induce interference on a nearby victim conductor.',
  },
  {
    question: 'What causes crosstalk on a PCB?',
    answer:
      'Mutual capacitance and mutual inductance between close traces, especially when routes run parallel. Fast edges, tight spacing, and long couples increase risk.',
  },
  {
    question: 'How can I reduce crosstalk?',
    answer:
      'Increase spacing, shorten parallel runs, use solid reference planes, route orthogonally on adjacent layers, control rise times, and terminate lines properly.',
  },
  {
    question: 'What is the difference between NEXT and FEXT?',
    answer:
      'NEXT (near-end) is observed at the driven end of the victim; FEXT (far-end) at the far end. This calculator estimates saturated/unsaturated NEXT with a quasi-static geometry model.',
  },
  {
    question: 'What is the difference between microstrip and stripline?',
    answer:
      'Microstrip sits on an outer layer over one reference plane (mixed dielectric). Stripline is embedded between planes in a more uniform dielectric and is usually better confined.',
  },
  {
    question: 'How does trace spacing affect crosstalk?',
    answer:
      'Larger s/h reduces the geometry coupling factor K_geom in this model (and generally weakens field overlap in real boards).',
  },
  {
    question: 'How does parallel routing length affect crosstalk?',
    answer:
      'For NEXT, coupling grows with length until L ≈ Lcrit = vp·tr/2, then saturates. Longer couples past Lcrit do not keep increasing NEXT under this picture.',
  },
  {
    question: 'What is coupled voltage?',
    answer:
      'The estimated victim voltage Vc = K × Vs for the selected NEXT coefficient K and aggressor swing Vs.',
  },
  {
    question: 'What is a crosstalk coefficient?',
    answer:
      'K is the dimensionless NEXT coupling ratio in this model: geometry factor times a length factor capped at 1 when saturated.',
  },
  {
    question: 'Does dielectric constant affect crosstalk?',
    answer:
      'εr changes effective permittivity and propagation velocity, which shifts Lcrit and therefore the length factor for a given physical couple.',
  },
  {
    question: 'Why does signal rise time matter?',
    answer:
      'Faster edges mean richer high-frequency content and a shorter Lcrit, so a fixed parallel length is more likely to sit in the saturated NEXT regime.',
  },
  {
    question: 'Can this calculator replace electromagnetic simulation?',
    answer:
      'No. It is a documented engineering estimate for loosely coupled traces. Critical SI still needs field solvers, stack-up data, and measurement.',
  },
];

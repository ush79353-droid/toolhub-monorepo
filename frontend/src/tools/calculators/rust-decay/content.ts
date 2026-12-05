import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'rd-what', label: "What's decay in Rust?" },
  {
    id: 'rd-how',
    label: 'How does decay work in Rust? Do structures decay in Rust?',
  },
  { id: 'rd-use', label: 'How to use our Rust decay calculator' },
  { id: 'rd-faq', label: 'FAQs' },
];

export const RD_FAQS: readonly FAQItem[] = [
  {
    question: 'Do structures decay in Rust?',
    answer:
      'Yes. Without adequate Tool Cupboard upkeep and building privilege, structures can lose health over time. Exact rates depend on material and server settings.',
  },
  {
    question: 'How do I calculate decay time in Rust?',
    answer:
      'This calculator multiplies a configured full-material duration by your current health percentage. It is a planning estimate, not a live server readout.',
  },
  {
    question: 'How do I stop decaying in Rust?',
    answer:
      'Keep the Tool Cupboard stocked with required upkeep resources, stay within cupboard coverage, and repair damaged blocks. Server rules may still apply soft or hard decay.',
  },
  {
    question: 'How long does it take for wood to decay in Rust?',
    answer:
      'Actual wood decay depends on game version and server config. In this calculator the illustrative wood full duration is 3 hours at 100% health (1.5 hours at 50%).',
  },
];

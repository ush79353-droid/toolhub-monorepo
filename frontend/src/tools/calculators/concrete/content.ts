import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CONCRETE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'concrete-understanding', label: 'Understanding concrete' },
  { id: 'concrete-purchasing', label: 'Concrete purchasing' },
  { id: 'concrete-curing', label: 'Hardening and curing' },
  { id: 'concrete-related', label: 'Related calculators' },
  { id: 'concrete-faq', label: 'FAQs' },
];

export const CONCRETE_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate slab concrete volume?',
    answer:
      'Convert length, width, and thickness to meters, then multiply: V = L × W × h. Multiply by quantity for multiple identical pours.',
  },
  {
    question: 'When should inner diameter be zero?',
    answer:
      'For a solid circular slab or footing, set inner diameter to 0. Any positive inner diameter models a hollow tube.',
  },
  {
    question: 'What does platform depth mean on stairs?',
    answer:
      'Platform depth is the thickness of the supporting base/slab behind the stepped body. It is not a landing length along the run.',
  },
  {
    question: 'Why order extra concrete?',
    answer:
      'Irregular forms, spillage, and settlement can use more than the geometric volume. Ordering slightly more reduces the risk of a short pour.',
  },
];

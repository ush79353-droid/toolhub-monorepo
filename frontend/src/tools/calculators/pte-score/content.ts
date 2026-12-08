import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PTE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'pte-what', label: 'What is PTE score?' },
  { id: 'pte-calculate', label: 'How to calculate PTE score' },
  { id: 'pte-use', label: 'How to use our PTE score calculator' },
  { id: 'pte-comparison', label: 'PTE score comparison' },
  { id: 'pte-immigration', label: 'PTE score for immigration' },
  { id: 'pte-faq', label: 'FAQs' },
];

export const PTE_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a good PTE score?',
    answer:
      'A good PTE score depends on the university, professional body, or visa category. Many academic programs set their own overall and skill minimums. Check the receiving organization’s published requirements rather than a single universal cutoff.',
  },
  {
    question: 'Is 65 PTE score enough for Australian PR?',
    answer:
      'It depends on the visa pathway, points test, and current Department of Home Affairs rules—including any required scores in Listening, Reading, Speaking, and Writing. A 65 overall is not a universal yes or no for PR. Verify the active requirements for your subclass on the official government site.',
  },
  {
    question: 'What PTE score is required for Canada?',
    answer:
      'Canadian immigration programs set their own English thresholds, and PTE Core and PTE Academic are not interchangeable for every pathway. Confirm which Pearson test and CLB/NCLC mapping your program accepts before relying on any single overall score.',
  },
  {
    question: 'How can I take the PTE exam?',
    answer:
      'Create an account on Pearson’s official PTE website, choose the correct test (Academic or Core), select a test center or online option where available, book a seat, and prepare with Pearson’s guidance. Bring required ID on test day.',
  },
  {
    question: 'How is PTE score calculated?',
    answer:
      'Pearson scores PTE Academic with its own scoring system. You receive an overall score plus communicative skill scores for Listening, Reading, Speaking, and Writing. The overall score is not a simple arithmetic average of the four skill scores. This calculator only interprets a score you already have.',
  },
  {
    question: 'How long is a PTE score valid?',
    answer:
      'Acceptance windows vary by institution and immigration authority. Many organizations treat English tests as valid for about two years, but you must confirm the rule that applies to your application.',
  },
  {
    question: 'Can I convert PTE to IELTS?',
    answer:
      'Published Pearson concordance tables provide approximate overall comparisons between PTE Academic and IELTS Academic. They do not guarantee identical acceptance. Always follow the destination’s stated test and score policy.',
  },
];

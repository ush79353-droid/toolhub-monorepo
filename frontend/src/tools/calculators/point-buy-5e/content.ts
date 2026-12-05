import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PB_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'pb-how', label: 'How to use the point buy calculator for 5e?' },
  { id: 'pb-what', label: 'What is DnD point buy?' },
  { id: 'pb-rules', label: 'What are the rules for DnD 5e point buy?' },
  {
    id: 'pb-modifiers',
    label: 'How do I calculate DnD ability score modifiers?',
  },
  { id: 'pb-faq', label: 'FAQs' },
];

export const PB_FAQS: readonly FAQItem[] = [
  {
    question: 'What are the six ability scores in DnD?',
    answer:
      'Strength, Dexterity, Constitution, Intelligence, Wisdom, and Charisma. Each score produces a modifier used throughout the game.',
  },
  {
    question: 'Can 27 point buy get to 16 in 5e?',
    answer:
      'Standard point buy only purchases base scores up to 15. Racial or species bonuses can raise a final score to 16 or higher (for example Human +1 on a purchased 15).',
  },
  {
    question: 'Can I put all 8s with point buy in 5e?',
    answer:
      'Yes. Six scores of 8 cost 0 points and leave the full 27-point budget unspent—legal but unusually weak for most campaigns.',
  },
  {
    question: 'What happens if I go over 27 points?',
    answer:
      'This calculator shows remaining points as negative and flags an over-budget warning. It does not silently lower your scores.',
  },
];

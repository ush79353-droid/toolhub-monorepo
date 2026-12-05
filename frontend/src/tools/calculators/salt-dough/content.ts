import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'sd-recipe', label: 'Salt dough recipe' },
  { id: 'sd-make', label: 'How to make the salt dough?' },
  { id: 'sd-use', label: 'How to use the salt dough calculator?' },
];

export const SD_FAQS: readonly FAQItem[] = [
  {
    question: 'What ratio does classic salt dough use?',
    answer:
      'The classic weight recipe here is 200 g flour : 200 g salt : 125 g water. Scaling flour scales salt and water by the same factor.',
  },
  {
    question: 'Can I mix cups and grams freely?',
    answer:
      'Each recipe keeps its own system. Classic dough is weight-based (grams); the volume recipe is cup-based. Cup↔mass conversions use ingredient-specific factors—one cup of flour is not the same mass as one cup of salt.',
  },
  {
    question: 'Is salt dough edible?',
    answer:
      'Treat salt dough as a craft material. High salt content makes unfinished dough unsuitable to eat. Finish and display pieces according to your craft project guidance.',
  },
];

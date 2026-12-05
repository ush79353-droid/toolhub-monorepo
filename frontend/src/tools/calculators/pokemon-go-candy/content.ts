import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PGC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'pgc-how-use',
    label: 'How to use this Pokémon Go Candy Calculator',
  },
  { id: 'pgc-related', label: 'Other related calculators' },
];

export const PGC_FAQS: readonly FAQItem[] = [
  {
    question: 'How many candies do I need to evolve?',
    answer:
      'It depends on the Pokémon—common costs include 12, 25, 50, 100, or 400. Enter the requirement shown in Pokémon GO for that species.',
  },
  {
    question: 'How does a Lucky Egg affect evolution XP?',
    answer:
      'This calculator uses 500 XP per evolution normally and 1,000 XP with a Lucky Egg (2×). Special events can differ in-game.',
  },
  {
    question: 'What happens to leftover candy?',
    answer:
      'Remaining candy = available − (evolutions × required). Leftovers stay for future evolutions or power-ups.',
  },
];

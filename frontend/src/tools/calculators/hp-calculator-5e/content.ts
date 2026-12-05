import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HP5E_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'hp5e-how-to', label: 'How to use the HP calculator for 5e' },
  { id: 'hp5e-what-are-hp', label: 'What are hit points in DnD?' },
  { id: 'hp5e-hit-die', label: 'What is a hit die in DnD 5e?' },
  { id: 'hp5e-how-to-calc', label: 'How to calculate HP in 5e' },
  { id: 'hp5e-faq', label: 'FAQs' },
];

export const HP5E_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I level up in DnD?',
    answer:
      'Your campaign awards levels via XP or milestone advancement. When you gain a level, increase your hit point maximum using your class Hit Die (average or roll) plus your Constitution modifier, then apply racial/feat bonuses such as Hill Dwarf or Tough.',
  },
  {
    question: "What is a barbarian's maximum hit points at level 1?",
    answer:
      'A level 1 Barbarian starts with 12 HP from the d12 maximum, plus their Constitution modifier, plus any applicable bonuses (for example Hill Dwarf or Tough).',
  },
  {
    question: 'How many hit points do you gain when leveling up?',
    answer:
      'After 1st level, take the fixed average for your class Hit Die (⌈HD/2⌉+1) or roll the die, then add your Constitution modifier. This calculator defaults to averages and can accept manual rolls.',
  },
  {
    question: 'Does Constitution increase HP in D&D 5e?',
    answer:
      'Yes. Your Constitution modifier is added at every character level, including 1st.',
  },
  {
    question: 'Does the Tough feat increase HP?',
    answer:
      'Yes. Tough adds 2 to your hit point maximum for each level you have.',
  },
  {
    question: 'Does Hill Dwarf increase maximum HP?',
    answer:
      'Yes. Dwarven Toughness adds 1 maximum hit point per character level.',
  },
  {
    question: 'What happens when a character reaches 0 HP?',
    answer:
      'At 0 current hit points a creature typically falls unconscious and may begin death saving throws. That is about current HP, not your calculated maximum HP.',
  },
  {
    question: 'What is the difference between Hit Dice and Hit Points?',
    answer:
      'Hit Dice determine how much HP you gain when leveling and how much you can spend on short rests. Hit points are your damage capacity; maximum HP is the ceiling calculated here.',
  },
];

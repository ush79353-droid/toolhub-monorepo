import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DROP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'dc-why', label: 'Why is it so helpful?' },
  { id: 'dc-how', label: 'How to use the drop chance calculator' },
  { id: 'dc-formula', label: 'Drop chance formula' },
  { id: 'dc-osrs', label: 'OSRS drop chance calculator — example' },
  { id: 'dc-faq', label: 'FAQs' },
];

export const DROP_FAQS: readonly FAQItem[] = [
  {
    question: 'What are the chances of a Terraria boss dropping nothing?',
    answer:
      'It depends on the boss, difficulty, and loot rules. A generic drop-chance model cannot say whether an entire boss drops “nothing.” Check the specific loot table for that version.',
  },
  {
    question: 'What is the chance of a Wither Skeleton dropping?',
    answer:
      'Clarify whether you mean the mob spawning or a specific item drop (e.g. skull). Rates depend on game edition, looting enchantments, and version—do not treat one number as universal.',
  },
  {
    question: 'What is the Hellfire Torch drop chance?',
    answer:
      'Item rates vary by game and version. This calculator estimates cumulative probability from a user-supplied rate; it does not hardcode unsupported game values.',
  },
  {
    question: 'What is the chance of a drowned dropping a trident?',
    answer:
      'In Minecraft, trident rates depend on edition and loot conditions. Enter the rate that applies to your version to estimate cumulative chance over many attempts.',
  },
];

import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ms-what', label: 'What is a stack of items in Minecraft?' },
  { id: 'ms-how-use', label: 'How to use the Minecraft stack calculator' },
  { id: 'ms-point', label: "What's the point of item stacks in Minecraft?" },
  { id: 'ms-drop', label: 'How to drop a stack of items in Minecraft' },
  { id: 'ms-split', label: 'How to split a stack in Minecraft' },
  { id: 'ms-calc', label: 'How to calculate stacks for Minecraft items' },
  {
    id: 'ms-example',
    label: 'How to calculate Minecraft stacks — a worked example',
  },
  { id: 'ms-faq', label: 'FAQs' },
];

export const MS_FAQS: readonly FAQItem[] = [
  {
    question: 'How many blocks are there in a stack?',
    answer:
      'Most stackable building blocks use a maximum of 64 per slot. Some items cap at 16, and tools/armor typically do not stack (1 per slot).',
  },
  {
    question: 'How many diamonds are in a stack of diamond blocks?',
    answer:
      'A stack of up to 64 diamond blocks holds 64 blocks. Each diamond block crafts from 9 diamonds, so 64 blocks represent 576 diamonds if fully converted—diamond gems themselves also stack to 64.',
  },
  {
    question: 'How many stacks are 1,000 blocks?',
    answer:
      'At 64 per stack: ⌊1000/64⌋ = 15 full stacks and 40 leftover blocks, needing 16 slots total.',
  },
  {
    question: 'Why is the Minecraft stack limit 64?',
    answer:
      'Minecraft uses fixed per-item stack caps for inventory design. 64 is the common maximum for many blocks; the game does not document a single public “why” beyond that system.',
  },
  {
    question: 'How many items fit in one inventory slot?',
    answer:
      'Up to the item’s max stack size—commonly 64, sometimes 16, or 1 for non-stackables.',
  },
  {
    question: 'Can I calculate stacks of 16 items?',
    answer:
      'Yes. Choose the 16-item preset (or custom) and enter your quantity.',
  },
  {
    question: 'Can I calculate non-stackable items?',
    answer:
      'Yes. Use stack size 1: each item needs its own slot, so total slots equals total items.',
  },
];

import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'mc-how-use',
    label: 'How do I use the Minecraft circle generator?',
  },
  {
    id: 'mc-how-make',
    label: 'How to make a circle in Minecraft? — Minecraft circle guide',
  },
  {
    id: 'mc-templates',
    label: 'Some Minecraft circle templates: A Minecraft circle chart',
  },
  { id: 'mc-tips', label: 'Building tips' },
  { id: 'mc-faq', label: 'FAQs' },
];

export const MC_FAQS: readonly FAQItem[] = [
  {
    question: 'How do you make a circle in Minecraft?',
    answer:
      'Arrange square blocks in symmetrical rows that approximate a curve. Use a generator or chart so opposite sides match, then place the outline (and fill if needed) block by block.',
  },
  {
    question: 'What is a Minecraft circle generator?',
    answer:
      'A tool that turns a diameter and outline thickness into a discrete block grid you can copy into your world—showing which cells get a block and how many blocks you need.',
  },
  {
    question: 'How many blocks do I need to build a Minecraft circle?',
    answer:
      'It depends on diameter, thickness, and the pixel pattern. This generator counts every ring cell in the same grid it draws—not a rough circumference formula.',
  },
  {
    question: 'Can you make a perfect circle in Minecraft?',
    answer:
      'Minecraft only places square blocks, so you get a pixelated approximation of a mathematical circle. Larger diameters look smoother; small ones stay visibly stepped.',
  },
  {
    question: 'What is the best diameter for a Minecraft circle?',
    answer:
      'There is no single best size—pick the diameter that fits your tower, lighthouse, arena, or roof. Odd and even diameters both work; they just center differently on the grid.',
  },
  {
    question: 'What is circle thickness?',
    answer:
      'Thickness is how many block layers form the outline. Thickness 1 is a thin ring; higher values thicken the wall until the disk is solid (thickness ≈ half the diameter).',
  },
  {
    question: 'Does the Minecraft circle generator work for large circles?',
    answer:
      'Yes, within a performance cap (currently 64 blocks). Very large grids stay usable on desktop; on mobile, cells scale down and you can scroll if needed.',
  },
];

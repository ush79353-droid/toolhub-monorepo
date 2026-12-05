import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const NP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'np-how-use', label: 'How to use the Nether portal calculator' },
  {
    id: 'np-make',
    label: 'How to make a Nether portal in Minecraft',
  },
  {
    id: 'np-obsidian',
    label: 'How many blocks of obsidian to make a Nether portal?',
  },
  { id: 'np-lava', label: 'How to make a Nether portal with lava?' },
  { id: 'np-link', label: 'How do I link Nether portals in Minecraft?' },
  { id: 'np-making', label: 'Making of the Nether portal calculator' },
  { id: 'np-faq', label: 'FAQs' },
];

export const NP_FAQS: readonly FAQItem[] = [
  {
    question: 'How big is a Nether portal?',
    answer:
      'The minimum inner opening is 2×3 (width×height). Frames can be larger up to the game’s maximum portal size for your edition. Corners are optional for the minimum frame.',
  },
  {
    question: 'How many blocks of obsidian do you need for a Nether portal?',
    answer:
      'A minimum frame uses 10 obsidian without corner blocks, or 14 if you include the four corners. Larger portals need more.',
  },
  {
    question: 'What is the 8:1 Nether coordinate ratio?',
    answer:
      'One block traveled in the Nether equals eight blocks in the Overworld on the horizontal axes (X and Z). Y is not scaled by 8.',
  },
  {
    question: 'Does the Y coordinate change between dimensions?',
    answer:
      'This calculator copies Y unchanged. Actual portal linking may still pick a different height based on Minecraft’s search rules.',
  },
  {
    question: 'How do I convert Overworld coordinates to Nether coordinates?',
    answer:
      'Nether X = floor(Overworld X ÷ 8), Nether Z = floor(Overworld Z ÷ 8), Y unchanged. Example: (800, 70, −400) → (100, 70, −50).',
  },
  {
    question: 'How do I convert Nether coordinates to Overworld coordinates?',
    answer:
      'Overworld X = Nether X × 8, Overworld Z = Nether Z × 8, Y unchanged. Example: (100, 70, −50) → (800, 70, −400).',
  },
  {
    question: 'Why is my Nether portal linking to the wrong portal?',
    answer:
      'Minecraft searches for existing portals near the ideal destination. Nearby portals, Y differences, and version-specific search ranges can redirect you. Build closer to the converted coords or remove conflicting portals.',
  },
  {
    question: 'Can I use negative coordinates?',
    answer:
      'Yes. Negative X/Z convert with the same 8:1 math; Overworld→Nether uses floor toward −∞ so negatives stay consistent.',
  },
];

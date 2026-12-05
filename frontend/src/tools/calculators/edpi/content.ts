import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const EDPI_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'edpi-dpi', label: 'What is DPI? What is sensitivity?' },
  { id: 'edpi-what', label: 'What is eDPI? And how to calculate eDPI?' },
  {
    id: 'edpi-games',
    label: 'How to calculate the eDPI for CS:GO, Fortnite, or Valorant?',
  },
  { id: 'edpi-how', label: 'How to use the eDPI calculator?' },
  { id: 'edpi-faq', label: 'FAQs' },
];

export const EDPI_FAQS: readonly FAQItem[] = [
  {
    question:
      'Can you use eDPI to compare mouse sensitivity between games?',
    answer:
      'eDPI is best for comparing setups within one game. Different titles use different sensitivity scales and yaw rates, so equal eDPI across games does not mean identical physical aim.',
  },
  {
    question: 'How do you compare mouse sensitivities between different games?',
    answer:
      'Use game-specific converters or measure cm/360° (physical distance for a full turn). That accounts for FOV, yaw multipliers, and engine differences that raw eDPI cannot.',
  },
  {
    question: 'What is the eDPI of 400 DPI and 1.00 sensitivity?',
    answer:
      'Under the standard multiplier formula: eDPI = 400 × 1.00 = 400. (Fortnite percentage mode would treat “1” as 1%, yielding 4 eDPI instead.)',
  },
  {
    question: 'Is eDPI important for gaming?',
    answer:
      'It helps compare DPI and in-game sensitivity within a compatible scale—useful when sharing settings with teammates or migrating DPI while keeping feel similar.',
  },
  {
    question: 'What is a good eDPI for FPS games?',
    answer:
      'There is no universal ideal. Preferred eDPI depends on the game, mousepad space, aiming style, and comfort. Avoid treating any single number as “best.”',
  },
  {
    question: 'Does mouse acceleration matter for gaming?',
    answer:
      'Yes. Acceleration changes how physical movement maps to in-game turns, so eDPI alone may not describe complete aiming behavior when acceleration is enabled.',
  },
];

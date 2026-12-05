import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ct-overview', label: 'Oh Christmas tree — the ultimate decoration' },
  { id: 'ct-how-to', label: 'How to use the calculator' },
  { id: 'ct-requirements', label: 'How to determine decoration requirements' },
  { id: 'ct-safety', label: 'Putting up Christmas decorations safely' },
  { id: 'ct-history', label: 'Mini Christmas tree history' },
  { id: 'ct-lighting', label: 'Decorating Christmas trees and lighting' },
  { id: 'ct-faq', label: 'FAQs' },
];

export const CT_FAQS: readonly FAQItem[] = [
  {
    question: 'How many ornaments do I need for my Christmas tree?',
    answer:
      'It depends on foliage height, bottom diameter, bauble size, and density. This calculator estimates bauble count from the cone lateral surface and a density preset (or a custom count).',
  },
  {
    question: 'How many Christmas lights do I need?',
    answer:
      'Enter how many times you wrap the tree (or the vertical spacing between wraps). The calculator estimates strand length along a conical helix—the same length model applies to ribbons.',
  },
  {
    question: 'How tall should my Christmas tree be?',
    answer:
      'Leave clearance for the stand, topper, and ceiling. Measure room height and subtract stand + topper allowances before choosing foliage height.',
  },
  {
    question: 'How do I calculate the size of my Christmas tree?',
    answer:
      'Measure foliage height from tip to the bottom of the branches, and bottom diameter across the widest lower foliage. Exclude bare trunk below the branches unless you decorate it.',
  },
  {
    question: 'How much garland do I need for a Christmas tree?',
    answer:
      'Use the strand-length estimate with your chosen rotations or spacing. Tighter spacing or more rotations increases length.',
  },
  {
    question: 'Should I decorate a natural or artificial Christmas tree differently?',
    answer:
      'Artificial trees often have more predictable branch layers; natural trees vary in density. The cone model is an approximation for both—adjust density and rotations to taste.',
  },
  {
    question: 'How do I distribute Christmas ornaments evenly?',
    answer:
      'Work in vertical zones (top/mid/bottom), step back often, and balance color/size. Heavier ornaments belong on stronger inner branches.',
  },
  {
    question: 'When should I put up my Christmas tree?',
    answer:
      'Timing is personal and cultural. Natural trees need water and a shorter indoor window; artificial trees can go up earlier if you prefer.',
  },
  {
    question: 'How can I decorate a Christmas tree safely?',
    answer:
      'Use a stable stand, keep away from heat sources, inspect light strings, avoid overloaded outlets, and keep candles away. Supervise children and pets.',
  },
  {
    question: 'Can I use the calculator for different tree shapes?',
    answer:
      'The model assumes a conical foliage silhouette. Slim or unusually irregular trees still work as estimates—tweak diameter and density rather than treating results as exact.',
  },
];

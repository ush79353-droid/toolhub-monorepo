import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AC_TONNAGE_TOC: readonly TableOfContentsItem[] = [
  { id: 'why-tonnage', label: 'Why Tonnage Matters' },
  { id: 'quick-estimate', label: 'Quick Estimate' },
  { id: 'manual-j', label: 'Simplified Manual J' },
  { id: 'example', label: 'Worked Example' },
  { id: 'faq', label: 'FAQ' },
];

export const AC_TONNAGE_FAQS = [
  {
    question: 'How many BTU is one ton of AC?',
    answer:
      'One ton of refrigeration (TR) equals 12,000 BTU per hour. Divide BTU/h by 12,000 to get tons.',
  },
  {
    question: 'What is a Manual J calculation?',
    answer:
      'ACCA Manual J is the industry standard residential HVAC load calculation. This tool offers only a simplified educational form (area × ceiling height plus people, windows, and exterior doors), not a full Manual J.',
  },
  {
    question: 'Why do quick estimate and Manual J disagree?',
    answer:
      'They use different models. The quick path follows ENERGY STAR room-AC chart guidance with sun/kitchen adjustments. Simplified Manual J is a volume-style load. Use a licensed contractor for equipment selection.',
  },
] as const;

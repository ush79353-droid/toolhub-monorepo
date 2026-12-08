import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MILEAGE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'mileage-intro', label: 'Mileage Calculator' },
  { id: 'mileage-how', label: 'How driving mileage is calculated' },
  { id: 'mileage-faq', label: 'FAQs' },
];

export const MILEAGE_FAQS: readonly FAQItem[] = [
  {
    question: 'Is this straight-line distance?',
    answer:
      'No. Distance and time come from a driving route (OSRM) between geocoded places (Nominatim). Straight-line (great-circle) distance is not used.',
  },
  {
    question: 'Why might my time differ from a map app?',
    answer:
      'OSRM estimates ignore live traffic and may choose a different road network snapshot than Google or Apple Maps. Treat times as approximate.',
  },
  {
    question: 'Can I enter ZIP codes or street addresses?',
    answer:
      'Yes. Autocomplete searches OpenStreetMap Nominatim for cities, addresses, postal codes, and landmarks. Select a suggestion when possible for better precision.',
  },
  {
    question: 'What if no route is found?',
    answer:
      'Some place pairs have no connected driving path in the router (islands, incomplete data, or identical points). Try clearer addresses or nearby towns.',
  },
];

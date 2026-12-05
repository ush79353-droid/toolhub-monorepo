import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RF_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'rf-cycle',
    label: 'Why does it rain? What does the water cycle look like?',
  },
  { id: 'rf-how', label: 'How to calculate rainfall volume' },
  { id: 'rf-why', label: 'Why calculate rainfall volume?' },
  { id: 'rf-use', label: 'How to use the rainfall calculator' },
  { id: 'rf-faq', label: 'FAQs' },
];

export const RF_FAQS: readonly FAQItem[] = [
  {
    question: 'How do meteorologists measure rainfall depth?',
    answer:
      'Rainfall depth is measured with rain gauges—manual tipping-bucket or weighing gauges at weather stations, and automated networks that report accumulation over fixed intervals.',
  },
  {
    question: 'What is the highest rainfall depth ever recorded?',
    answer:
      'Extreme rainfall records depend on duration (hour, day, year), location, and official meteorological verification. Short-period and long-period extremes differ; cite national weather services for current verified records rather than informal claims.',
  },
  {
    question: 'Which country has the highest precipitation volume?',
    answer:
      'National precipitation volume depends on both average rainfall depth and land area. A large wet country can have more total volume than a smaller region with higher local depths.',
  },
  {
    question: 'How much water falls as precipitation each year?',
    answer:
      'Earth’s hydrological cycle moves enormous water volumes through evaporation, condensation, and precipitation. Global annual precipitation is on the order of hundreds of thousands of cubic kilometers; exact figures vary by climate dataset.',
  },
  {
    question: 'How much is an inch of rain?',
    answer:
      '1 inch = 25.4 mm. Over 1 m², one inch of rain is about 25.4 liters of theoretical rainfall volume.',
  },
  {
    question: 'How much water can I collect from my roof?',
    answer:
      'Theoretical volume = rainfall depth × roof (catchment) area. Actual collected water is usually less because of runoff losses, first-flush discard, evaporation, leakage, and system efficiency.',
  },
  {
    question: 'What is a catchment area?',
    answer:
      'A catchment area is the surface from which rainfall is collected or drained—such as a roof, yard, or watershed contributing runoff to a point.',
  },
  {
    question: 'Does rainfall volume equal collected water volume?',
    answer:
      'No. Theoretical rainfall volume assumes uniform depth over the area. Harvested volume is typically lower after losses and collection efficiency.',
  },
];

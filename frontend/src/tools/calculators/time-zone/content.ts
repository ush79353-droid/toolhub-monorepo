import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TZ_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'tz-what', label: 'What is Time Zone?' },
  { id: 'tz-map', label: 'The Time Zone Map' },
  { id: 'tz-us-map', label: 'U.S. Time Zone Map' },
  { id: 'tz-dst', label: 'Daylight Saving Time' },
  { id: 'tz-related', label: 'Related calculators' },
  { id: 'tz-faq', label: 'FAQs' },
];

export const TZ_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I convert time between two cities?',
    answer:
      'Enter the date and local time, choose the source IANA zone (From) and destination (To), then Calculate. The result shows the converted clock, offsets, and any date change.',
  },
  {
    question: 'Does this calculator handle daylight saving time?',
    answer:
      'Yes. Offsets come from IANA rules for the selected instant, so spring-forward gaps and fall-back folds are detected instead of using a fixed year-round offset.',
  },
  {
    question: 'Why is my local time marked nonexistent?',
    answer:
      'During a spring-forward transition, clocks skip an hour. Times in that gap never occur locally—pick a valid clock time outside the gap.',
  },
  {
    question: 'What does Earlier / Later mean on fall-back day?',
    answer:
      'When clocks fall back, one local time occurs twice. Earlier uses the first occurrence (still on daylight time); Later uses the second (standard time).',
  },
  {
    question: 'What is the difference between UTC and GMT?',
    answer:
      'UTC is the modern civil time standard kept by atomic clocks. GMT historically refers to mean solar time at Greenwich; in everyday use they often match, but UTC is the precise reference this tool uses via IANA zones.',
  },
];

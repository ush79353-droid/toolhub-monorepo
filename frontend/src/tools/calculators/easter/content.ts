import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const EASTER_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'easter-what', label: 'What is Easter for?' },
  { id: 'easter-how', label: 'How does the Easter calculator work?' },
  {
    id: 'easter-example',
    label: 'How is Easter date calculated — an example?',
  },
  {
    id: 'easter-ten-years',
    label: 'Calculating Easter Sunday dates for the next ten years',
  },
  { id: 'easter-days', label: 'How many days are there until Easter?' },
  { id: 'easter-faq', label: 'FAQs' },
];

export const EASTER_FAQS: readonly FAQItem[] = [
  {
    question: 'When is Easter 2022?',
    answer:
      'Western Gregorian Easter Sunday in 2022 was April 17. The Meeus/Jones/Butcher computus places Easter on the first Sunday after the ecclesiastical Paschal Full Moon for that year.',
  },
  {
    question: 'What date was Easter 2016?',
    answer:
      'Western Gregorian Easter Sunday in 2016 was March 27. Easter can fall in March or April depending on the year.',
  },
  {
    question: "When was the last time Easter was on April Fool's Day?",
    answer:
      'Easter Sunday fell on April 1 in 2018 (and again in 2029 under the Gregorian computus). Future April 1 Easters can be found by checking years with the calculator rather than guessing.',
  },
  {
    question: 'Do they celebrate Easter in Canada?',
    answer:
      'Yes—Christian communities in Canada celebrate Easter. Good Friday and Easter Monday are observed in many places; whether they are statutory holidays depends on the province/territory and employment rules.',
  },
];

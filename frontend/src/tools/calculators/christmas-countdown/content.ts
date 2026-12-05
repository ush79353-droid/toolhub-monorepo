import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CCD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ccd-days', label: 'How many days till Christmas?' },
  { id: 'ccd-what-day', label: 'What day is Christmas?' },
  { id: 'ccd-winter', label: 'Other winter calculators' },
  { id: 'ccd-faq', label: 'FAQs' },
];

/** Fourth Thursday of November (US Thanksgiving) for a Gregorian year. */
export function usThanksgivingIso(year: number): string {
  // Nov 1 weekday (UTC); Thursday = 4
  const nov1 = new Date(Date.UTC(year, 10, 1));
  const dow = nov1.getUTCDay();
  const firstThu = 1 + ((4 - dow + 7) % 7);
  const fourthThu = firstThu + 21;
  return `${year}-11-${String(fourthThu).padStart(2, '0')}`;
}

export const CCD_FAQS: readonly FAQItem[] = [
  {
    question: 'How many days between Thanksgiving and Christmas?',
    answer:
      'In the United States, Thanksgiving is the fourth Thursday of November and Christmas is December 25, so the interval changes by year. Use the calendar span from that Thanksgiving date to December 25 of the same year—there is no single fixed number for every year.',
  },
  {
    question: 'How do I calculate the remaining days until Christmas?',
    answer:
      'Choose a From date. If it is on or before December 25, target that year’s Christmas; if after December 25, use next year’s December 25. Subtract calendar days (Christmas − From). Same day → 0.',
  },
  {
    question: 'Is Christmas always on December 25th?',
    answer:
      'December 25 is the standard Western Christian Christmas date on the Gregorian calendar. Some Eastern Orthodox churches celebrate Christmas on January 7 (Gregorian) because of their liturgical calendar practices.',
  },
  {
    question: 'Why do you give gifts on Christmas?',
    answer:
      'Gift-giving is a long-standing Christmas custom in many cultures, often linked in Christian tradition to the gifts presented to Jesus by the Magi (Wise Men). Practices vary by family and culture.',
  },
];

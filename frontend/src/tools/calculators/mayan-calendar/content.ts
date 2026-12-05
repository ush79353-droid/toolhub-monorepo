import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MAYAN_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'mayan-what', label: 'What is the Mayan calendar?' },
  { id: 'mayan-history', label: 'History of the Mayan calendar' },
  { id: 'mayan-how', label: 'How does the Mayan calendar work?' },
  { id: 'mayan-long-count', label: 'The Mayan Long Count calendar' },
  { id: 'mayan-tzolkin', label: "The Tzolk'in calendar" },
  { id: 'mayan-haab', label: "The Haab' calendar" },
  { id: 'mayan-round', label: 'The Calendar Round' },
  {
    id: 'mayan-convert',
    label: 'How to convert Gregorian dates to Mayan dates',
  },
  { id: 'mayan-math', label: 'Mayan calendar mathematics' },
  { id: 'mayan-faq', label: 'FAQs' },
];

export const MAYAN_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the Mayan calendar?',
    answer:
      'The ancient Maya used several interlocking calendars: the Long Count for absolute chronology, the 260-day Tzolk’in for ritual timing, the 365-day Haab’ for the solar year, and the Calendar Round that pairs Tzolk’in with Haab’.',
  },
  {
    question: 'How does the Mayan Calendar Converter work?',
    answer:
      'It converts your Gregorian date to a Julian Day Number, subtracts the selected correlation constant (default GMT 584283), then derives Long Count places plus Tzolk’in and Haab’ from the same day total.',
  },
  {
    question: 'What is the Mayan Long Count?',
    answer:
      'A place-value day count written as Baktun.Katun.Tun.Uinal.Kin. Units are 144,000 / 7,200 / 360 / 20 / 1 days. The Tun uses 18×20 (360), not a full base-20 step.',
  },
  {
    question: "What is the Tzolk'in calendar?",
    answer:
      'A 260-day sacred cycle combining numbers 1–13 with 20 day names. Both advance together, so each (number, name) pair repeats every 260 days.',
  },
  {
    question: "What is the Haab' calendar?",
    answer:
      'A 365-day vague solar year: 18 named months of 20 days plus a 5-day Wayeb’ period. It does not insert Gregorian leap days.',
  },
  {
    question: 'What is the Calendar Round?',
    answer:
      'The combination of a Tzolk’in date with a Haab’ date. Because LCM(260,365)=18,980, the same pair repeats every 18,980 days (~52 Haab’ years).',
  },
  {
    question: 'What does 13.0.0.0.0 mean?',
    answer:
      'Under GMT, 13.0.0.0.0 is Long Count day 1,872,000—the completion of 13 baktuns—corresponding to 21 December 2012 Gregorian, with Calendar Round 4 Ajaw 3 K’ank’in. It marks a cycle milestone, not an “end of the world.”',
  },
  {
    question: 'What is the GMT correlation constant?',
    answer:
      'The Goodman–Martínez–Thompson constant 584283 is the Julian Day Number assigned to Maya epoch 0.0.0.0.0 (4 Ajaw 8 Kumk’u). Changing the constant shifts every converted Gregorian date.',
  },
  {
    question: 'Was the Mayan calendar supposed to predict the end of the world?',
    answer:
      'No. Popular 2012 claims confused a baktun-cycle milestone with apocalypse mythology. Maya timekeeping continued past 13.0.0.0.0 just as an odometer keeps counting.',
  },
  {
    question: 'Can I convert ancient historical dates?',
    answer:
      'The UI supports Gregorian years 1–9999 (proleptic). Deep BCE dates exist mathematically via JDN and the correlation, but browser date inputs are limited to that CE range.',
  },
];

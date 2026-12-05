import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CHR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is Chronological Age?' },
  { id: 'how-calc', label: 'How Is Chronological Age Calculated?' },
  { id: 'manual', label: 'Calculating Chronological Age Manually' },
  { id: 'calculator', label: 'Chronological Age Calculator' },
  { id: 'on-date', label: 'How Old Was I on This Date?' },
  { id: 'time', label: 'This Is Your Time!' },
  { id: 'expectancy', label: 'Average Life Expectancy' },
  { id: 'chr-faq', label: 'Frequently Asked Questions' },
];

export const CHR_FAQS: readonly FAQItem[] = [
  {
    question: 'What are the four types of age?',
    answer:
      'People often discuss chronological, biological, developmental, and social (or psychological) age. This tool measures chronological age only.',
  },
  {
    question: 'How do I know my chronological age?',
    answer:
      'Enter your date of birth and a comparison date (often today) to see exact years, months, and days.',
  },
  {
    question: 'How is chronological age measured?',
    answer:
      'By calendar arithmetic from birth to the comparison date—not by dividing total days by 365.',
  },
  {
    question: 'What is the difference between chronological age and biological age?',
    answer:
      'Chronological age is time since birth. Biological age estimates physiological aging and is outside this calculator.',
  },
  {
    question: 'How do I calculate my exact age in years, months, and days?',
    answer:
      'Subtract birthdate from the comparison date with calendar borrow for months and days.',
  },
  {
    question: 'How do I calculate my age manually?',
    answer:
      'Subtract years, then months, then days, borrowing from months/years when needed.',
  },
  {
    question: 'Is chronological age the same as actual age?',
    answer:
      'In everyday speech, yes—your completed calendar age since birth.',
  },
  {
    question: 'What is my chronological age?',
    answer: 'Use this calculator with your birthdate and today’s date (or another as-of date).',
  },
  {
    question: 'Can chronological age be different from biological age?',
    answer: 'Yes—lifestyle and health can make biological aging diverge from calendar age.',
  },
  {
    question: 'How many days old am I?',
    answer: 'See total elapsed calendar days between birth and the comparison date.',
  },
  {
    question: 'How many months old am I?',
    answer: 'Completed months = years×12 + remaining months in the exact age.',
  },
  {
    question: 'How many weeks old am I?',
    answer: '⌊total days ÷ 7⌋ completed weeks, plus leftover days.',
  },
  {
    question: 'How many hours old am I?',
    answer:
      'Approximate as days×24 without birth time; this tool focuses on calendar Y/M/D and day totals.',
  },
  {
    question: 'How many minutes old am I?',
    answer: 'Approximate as days×1,440 without birth-time precision.',
  },
  {
    question: 'How do I calculate age between two dates?',
    answer: 'Set date of birth and comparison date to those two dates.',
  },
  {
    question: 'How do leap years affect chronological age?',
    answer:
      'They change February’s length and total day counts; exact Y/M/D still uses calendar borrow.',
  },
  {
    question: 'How is age calculated for someone born on February 29?',
    answer:
      'Exact age uses calendar math; next birthday uses March 1 in non-leap years here.',
  },
  {
    question: 'What happens when the current date is before my birthday?',
    answer:
      'Completed years reflect that the birthday has not occurred yet this year; months/days fill the remainder.',
  },
  {
    question: 'Can I calculate my age on a past date?',
    answer: 'Yes—set the comparison date to that historical date.',
  },
  {
    question: 'Can I calculate my age on a future date?',
    answer: 'Yes—set a future comparison date on or after your birthdate.',
  },
  {
    question: 'What is chronological age in psychology?',
    answer:
      'Calendar age used as a reference when discussing development, schooling, or assessments—not a diagnosis.',
  },
  {
    question: 'What is chronological age in medicine?',
    answer:
      'Time since birth used for dosing ranges, screening schedules, and documentation—follow clinician guidance.',
  },
  {
    question: 'Why is chronological age important?',
    answer:
      'It anchors eligibility, milestones, and records even when other “ages” are discussed.',
  },
  {
    question: 'How do doctors use chronological age?',
    answer:
      'As a baseline for age-banded care; it does not replace clinical judgment or biological assessments.',
  },
  {
    question: 'What is the difference between chronological age and developmental age?',
    answer:
      'Developmental age compares skills or growth to typical milestones; chronological age is calendar time.',
  },
  {
    question: 'What is the difference between chronological age and mental age?',
    answer:
      'Mental age is a historical testing construct; chronological age remains calendar time since birth.',
  },
  {
    question: 'How does chronological age differ from corrected age?',
    answer:
      'Corrected (adjusted) age for preterm infants accounts for prematurity; this tool reports chronological age only.',
  },
  {
    question: 'Can two people have the same chronological age but different biological ages?',
    answer: 'Yes—that is a common reason people distinguish the two concepts.',
  },
  {
    question: 'What is the average life expectancy?',
    answer:
      'Population averages vary by country and cohort; they are not individual predictions from chronological age.',
  },
  {
    question: 'How accurate is an online chronological age calculator?',
    answer:
      'Calendar Y/M/D and day counts here are deterministic given valid dates and the documented Feb 29 rule.',
  },
  {
    question: 'Does chronological age include the birth date?',
    answer:
      'On the birth date, age is 0y 0m 0d; total days use exclusive day difference (0 on the birth day).',
  },
  {
    question: 'How do I calculate my completed age?',
    answer: 'Use the years/months/days shown—those are completed calendar units.',
  },
  {
    question: 'What is the difference between completed years and running age?',
    answer:
      'Completed years are whole birthdays passed; “running” language sometimes includes the current incomplete year.',
  },
];

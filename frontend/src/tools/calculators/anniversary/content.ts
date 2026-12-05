import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { getAllGiftRows } from './gifts';

export const ANN_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is an Anniversary?' },
  { id: 'calculator', label: 'Anniversary Calculator' },
  { id: 'wedding-when', label: 'When Is My Wedding Anniversary?' },
  { id: 'how-to', label: 'How to Calculate an Anniversary' },
  { id: 'traditional', label: 'Traditional Anniversary Gifts' },
  { id: 'modern', label: 'Modern Anniversary Gifts' },
  { id: 'milestones', label: 'Wedding Anniversary Milestones' },
  { id: 'married', label: 'How Long Have We Been Married?' },
  { id: 'next', label: 'How to Calculate the Next Anniversary' },
  { id: 'ymd', label: 'Years, Months, and Days Together' },
  { id: 'example', label: 'Anniversary Calculation Example' },
  { id: 'why', label: 'Why Anniversary Dates Matter' },
  { id: 'world', label: 'Anniversary Celebrations Around the World' },
  { id: 'gift-table', label: 'Gift Reference Table' },
  { id: 'ann-faq', label: 'Frequently Asked Questions' },
];

export const ANN_GIFT_ROWS = getAllGiftRows();

export const ANN_FAQS: readonly FAQItem[] = [
  {
    question: 'How long have I been married?',
    answer:
      'Enter your wedding date with wedding context enabled. The calculator shows completed years, months, and days since that date.',
  },
  {
    question: 'When is my next wedding anniversary?',
    answer:
      'The next annual occurrence of your wedding month and day on or after today (March 1 if you married on Feb 29 and the year is not a leap year).',
  },
  {
    question: 'How do I calculate my wedding anniversary?',
    answer:
      'Select the original wedding date, check the wedding option, and read elapsed time plus the next date and countdown.',
  },
  {
    question: 'How many years have we been together?',
    answer:
      'Use your relationship start date as the anniversary date. Completed years are whole anniversary years finished so far.',
  },
  {
    question: 'How many days until my next anniversary?',
    answer:
      'Days until next is the exclusive calendar-day count from today to the next observance.',
  },
  {
    question: 'What is a 5-year wedding anniversary called?',
    answer:
      'Often the wooden anniversary in traditional English-language lists; modern lists may suggest silverware.',
  },
  {
    question: 'What is a 10-year wedding anniversary called?',
    answer: 'Traditionally tin or aluminum; modern lists often suggest diamond jewelry.',
  },
  {
    question: 'What is a 15-year wedding anniversary called?',
    answer: 'Traditionally crystal; modern lists often suggest watches.',
  },
  {
    question: 'What is a 20-year wedding anniversary called?',
    answer: 'Traditionally china; modern lists often suggest platinum.',
  },
  {
    question: 'What is a 25-year wedding anniversary called?',
    answer: 'The silver anniversary in many English-language traditions.',
  },
  {
    question: 'What is a 30-year wedding anniversary called?',
    answer: 'Traditionally pearl; modern lists often suggest diamond.',
  },
  {
    question: 'What is a 40-year wedding anniversary called?',
    answer: 'Often associated with ruby in common gift guides.',
  },
  {
    question: 'What is a 50-year wedding anniversary called?',
    answer: 'The golden anniversary.',
  },
  {
    question: 'What is a 60-year wedding anniversary called?',
    answer: 'Often called the diamond anniversary in gift guides.',
  },
  {
    question: 'What are traditional wedding anniversary gifts?',
    answer:
      'Year-themed materials such as paper (1st), wood (5th), silver (25th), and gold (50th). See the gift table—conventions vary by culture.',
  },
  {
    question: 'What are modern wedding anniversary gifts?',
    answer:
      'Updated lists pair years with items like clocks, china, or jewelry. They are suggestions, not rules.',
  },
  {
    question: 'How do I calculate the number of years between two dates?',
    answer:
      'Use calendar subtraction of years/months/days—the same method this tool uses—not milliseconds divided by 365.25.',
  },
  {
    question: 'How do leap years affect anniversaries?',
    answer:
      'They change February’s length and total day counts. Feb 29 weddings use March 1 as the observed date in non-leap years here.',
  },
  {
    question: 'What happens if I got married on February 29?',
    answer:
      'In leap years the date is Feb 29; otherwise this calculator observes March 1.',
  },
  {
    question: 'Can I calculate a relationship anniversary?',
    answer: 'Yes—choose Relationship anniversary and enter the start date.',
  },
  {
    question: 'Can I calculate a work anniversary?',
    answer: 'Yes—choose Work anniversary and enter your start date.',
  },
  {
    question: 'How do I calculate a business anniversary?',
    answer: 'Choose Business anniversary and enter the founding or launch date.',
  },
  {
    question: 'How many months have we been together?',
    answer:
      'Completed months equal years×12 plus remaining months from the exact duration.',
  },
  {
    question: 'How many days have we been married?',
    answer:
      'Total days elapsed counts exclusive calendar days from the wedding date to today.',
  },
  {
    question: 'How do I calculate my anniversary without an online calculator?',
    answer:
      'Find this year’s date (or next year’s if it already passed), then count days and also subtract calendar Y/M/D from the original date.',
  },
  {
    question: 'What is the difference between an anniversary and a birthday?',
    answer:
      'Both are annual observances of a date. Birthdays mark birth; anniversaries mark another event such as a wedding or hire date.',
  },
  {
    question: 'What anniversary is celebrated after 25 years?',
    answer: 'The 25th, commonly called the silver anniversary.',
  },
  {
    question: 'What is a diamond wedding anniversary?',
    answer:
      'Often the 60th in gift guides (sometimes also associated with the 75th in other lists).',
  },
  {
    question: 'What is a golden wedding anniversary?',
    answer: 'The 50th anniversary in many English-language traditions.',
  },
  {
    question: 'How do I find the weekday of my wedding anniversary?',
    answer:
      'The results show the weekday of the next observance (UTC date-only weekday).',
  },
  {
    question: 'How do I calculate the next anniversary date?',
    answer:
      'Take the next occurrence of the month/day on or after today, applying the Feb 29 rule when needed.',
  },
  {
    question: 'Can an anniversary fall on a different weekday every year?',
    answer: 'Yes—weekdays shift each year (and further after leap days).',
  },
  {
    question: 'What is the first wedding anniversary gift?',
    answer: 'Traditionally paper; modern lists often suggest clocks.',
  },
  {
    question: 'What is the traditional gift for a 50th anniversary?',
    answer: 'Gold, in common traditional lists.',
  },
  {
    question: 'Can I calculate anniversaries for future dates?',
    answer:
      'Yes—enter a future start date to see a countdown to the first occurrence rather than negative years.',
  },
];

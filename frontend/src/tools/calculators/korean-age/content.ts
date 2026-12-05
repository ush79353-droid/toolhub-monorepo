import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const KA_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'how-to-use', label: 'How to use the Korean age calculator' },
  { id: 'how-to-calculate', label: 'How to calculate Korean age?' },
  { id: 'examples', label: 'Calculating Korean age — examples' },
  { id: 'why-important', label: 'Why is age important for Koreans?' },
  { id: 'korean-age-faq', label: 'FAQs' },
];

export const KA_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate my Korean age?',
    answer:
      'Subtract your year of birth from the current calendar year, then add one. The result is traditional Korean age (세).',
  },
  {
    question: 'How old is 18 in Korean age?',
    answer:
      'An international age of 18 corresponds to 19 under the traditional Korean age calculation (18 + 1).',
  },
  {
    question: 'Is Korean age different from your American age?',
    answer:
      'Yes. International (including U.S.) age counts completed birthdays. Traditional Korean age starts at 1 at birth and rises every January 1, so it is often one or two years higher.',
  },
  {
    question: 'Why was Korean age one year higher?',
    answer:
      'Historically, a newborn was counted as one year old, and everyone gained a year on New Year’s Day rather than on their birthday.',
  },
  {
    question: 'Does South Korea still use Korean age?',
    answer:
      'Since June 2023, South Korea uses international age for most official and legal purposes. Traditional Korean age remains culturally familiar in conversation and history.',
  },
  {
    question: 'When does Korean age increase?',
    answer:
      'Under the traditional system, age increases on January 1 of the calendar year, not on the person’s birthday.',
  },
  {
    question: 'How old is a baby in Korean age?',
    answer:
      'A newborn is traditionally considered one year old under the traditional Korean age system.',
  },
  {
    question: 'What formula does this calculator use?',
    answer:
      'Birth-year method: current year − birth year + 1. Current-age method: international age + 1.',
  },
  {
    question: 'What is 2000 birth year in 2026 Korean age?',
    answer: '2026 − 2000 + 1 = 27 traditional Korean years.',
  },
  {
    question: 'What is Korean age for someone born in 2005 (year 2026)?',
    answer: '22 traditional Korean years.',
  },
  {
    question: 'What is Korean age for someone born in 1995 (year 2026)?',
    answer: '32 traditional Korean years.',
  },
  {
    question: 'What is Korean age for someone born in 2010 (year 2026)?',
    answer: '17 traditional Korean years.',
  },
  {
    question: 'Is the result my legal age in South Korea?',
    answer:
      'No. This tool reports traditional Korean age for education and culture. Legal/admin age generally follows international age after June 2023.',
  },
  {
    question: 'Do I need my exact birthday?',
    answer:
      'Not for traditional Korean age by birth year—only the calendar years matter. Birthday matters for international age.',
  },
  {
    question: 'Can I edit the current year?',
    answer:
      'Yes. It defaults to today’s calendar year but can be changed for historical or planning scenarios.',
  },
  {
    question: 'What if my birthday has not occurred yet this year?',
    answer:
      'International age may still be one year lower until your birthday, while traditional Korean age already uses the calendar-year formula.',
  },
  {
    question: 'Example: born December 2000, June 2026?',
    answer:
      'Traditional Korean age = 27. International age = 25 until the December birthday.',
  },
  {
    question: 'Does mannai (만 나이) mean international age?',
    answer:
      'Yes—만 나이 is the international (full) age system now used for most official purposes in South Korea.',
  },
  {
    question: 'What is yeon nai (연 나이)?',
    answer:
      'A calendar-year age sometimes used in everyday speech: current year − birth year (without +1). This calculator uses traditional 세 (+1).',
  },
  {
    question: 'Why label the result “traditional”?',
    answer:
      'To avoid implying it is the current legal age standard after the 2023 reform.',
  },
  {
    question: 'Can current international age be zero?',
    answer:
      'Yes—for a newborn, traditional Korean age becomes 1.',
  },
  {
    question: 'Are negative ages allowed?',
    answer: 'No. Negative ages and future birth years are rejected.',
  },
  {
    question: 'Does the calculator use my device timezone incorrectly?',
    answer:
      'Current year defaults from the device’s local calendar year. You can override the year field if needed.',
  },
  {
    question: 'Related Omega tools?',
    answer:
      'Try the Age Calculator, Chronological Age Calculator, Birthday Calculator, or Half Birthday Calculator for international age workflows.',
  },
  {
    question: 'How do Share Result and Reload work?',
    answer:
      'Share copies method, years/age, traditional Korean age, and URL. Reload restores birth-year mode with today’s year and empty inputs.',
  },
  {
    question: 'What does Clear All Changes do?',
    answer:
      'It clears entered values while keeping the selected method and a fresh current-year default.',
  },
  {
    question: 'Is Korean age always exactly +1 vs international age?',
    answer:
      'Often +1, and sometimes +2 before the birthday in the birth year relative to calendar counting—compare carefully when precision matters.',
  },
  {
    question: 'Do school grades still discuss Korean age?',
    answer:
      'Cohort and school-year talk may still reference calendar-year conventions culturally, while official records use international age.',
  },
  {
    question: 'Can I use this for visa or ID forms?',
    answer:
      'No—use the age system required by the authority (usually international age).',
  },
  {
    question: 'How many FAQs does this page cover?',
    answer:
      'Dozens of common questions about formulas, the 2023 reform, babies, and method switching.',
  },
  {
    question: 'What if birth year equals current year?',
    answer:
      'Traditional Korean age is 1 (current − birth + 1).',
  },
  {
    question: 'Upper limit on age input?',
    answer:
      'International age inputs are capped at a sensible maximum (150) to catch typos.',
  },
];

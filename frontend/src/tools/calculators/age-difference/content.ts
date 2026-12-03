import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is an Age Difference?' },
  { id: 'calculator', label: 'Age Difference Calculator' },
  { id: 'how-to', label: 'How to Calculate Age Difference' },
  { id: 'example', label: 'Worked Example: Alex and Jordan' },
  { id: 'ymd', label: 'Years, Months, and Days' },
  { id: 'relationships', label: 'Age Difference in Relationships' },
  { id: 'gap', label: 'Age Gap Between Two People' },
  { id: 'from-dob', label: 'From Dates of Birth' },
  { id: 'from-years', label: 'From Years of Birth' },
  { id: 'compare', label: 'Compare Two People’s Ages' },
  { id: 'older', label: 'Understanding Older and Younger' },
  { id: 'leap', label: 'How Leap Years Affect Age Difference' },
  { id: 'exact-dates', label: 'Why Exact Dates Matter' },
  { id: 'ad-faq', label: 'Frequently Asked Questions' },
];

export const AD_FAQS: readonly FAQItem[] = [
  {
    question:
      'How do I calculate the age difference between two people given their ages?',
    answer:
      'Subtract the smaller duration from the larger (years, then months, then days). Whole-year ages alone give a year gap only—not exact months/days.',
  },
  {
    question: 'What is the age gap formula for years of birth?',
    answer: '|BirthYear₁ − BirthYear₂|. This is approximate without months and days.',
  },
  {
    question: 'What is the age difference between two dates?',
    answer:
      'The calendar interval between the earlier and later birth date (completed years, months, and days).',
  },
  {
    question: 'How do I calculate age difference in years?',
    answer: 'Use the years component of the calendar (or duration) difference.',
  },
  {
    question: 'How do I calculate age difference in months?',
    answer:
      'Completed months = years×12 + remaining months. DOB mode uses calendar months.',
  },
  {
    question: 'How do I calculate age difference in days?',
    answer:
      'With both birth dates, count exclusive calendar days between them. Age-only mode cannot invent exact day counts from whole years.',
  },
  {
    question: 'How do I calculate the age difference between 24 and 31?',
    answer: '31 − 24 = 7 years (year-precision only).',
  },
  {
    question: 'How do I calculate the age difference between two birth dates?',
    answer:
      'Enter both dates in From dates of birth mode. Example: 1995-06-15 and 2000-09-20 → 5 years, 3 months, 5 days.',
  },
  {
    question: 'Is age difference the same as age gap?',
    answer:
      'In everyday use, yes—both mean how far apart two people are in age.',
  },
  {
    question: 'How do I find out who is older?',
    answer:
      'The person with the earlier birth date (or larger entered age / earlier birth year) is older.',
  },
  {
    question: 'Can I calculate age difference without knowing birth dates?',
    answer:
      'Yes—use ages or birth years, but results are only as precise as those inputs.',
  },
  {
    question: 'Is a five-year age gap significant?',
    answer:
      'That is a personal or cultural judgment. This tool only measures calendar or entered-age gaps.',
  },
  {
    question: 'How accurate is an age difference calculator?',
    answer:
      'DOB mode is calendar-accurate. Year-only and incomplete ages are approximate by design.',
  },
  {
    question: 'Does the calculator account for leap years?',
    answer: 'Yes in date-of-birth mode (month lengths and total days).',
  },
  {
    question: 'How do I calculate an age gap from birth years?',
    answer: 'Take the absolute difference of the two years and label it approximate.',
  },
  {
    question: 'Can two people born in the same year have different ages?',
    answer:
      'Yes—up to almost one year apart depending on birth months and days.',
  },
  {
    question: 'How do I calculate the age difference between siblings?',
    answer: 'Use both birth dates for an exact gap, or ages if that is all you know.',
  },
  {
    question: 'How do I calculate the age gap between couples?',
    answer:
      'Same math as any two people. The tool does not judge relationship norms.',
  },
  {
    question: 'What is the age difference between 1990 and 1995?',
    answer: 'Approximately 5 years (birth-year method).',
  },
  {
    question: 'What is the age difference between 2000 and 2005?',
    answer: 'Approximately 5 years.',
  },
  {
    question: 'How many months are in a five-year age difference?',
    answer: '60 completed months if the gap is exactly five years with no leftover months.',
  },
  {
    question: 'How many days are in a five-year age difference?',
    answer:
      'It depends on leap days in the span—compute from the two birth dates.',
  },
  {
    question: 'Can I calculate the exact age gap using only ages in years?',
    answer:
      'No. Whole-year ages cannot fix months and days. Enter DOBs for exactness.',
  },
  {
    question: 'How do different month lengths affect age differences?',
    answer:
      'DOB mode borrows using real month lengths. Age mode uses 30-day months when borrowing days from durations.',
  },
  {
    question: 'What happens when someone is born on February 29?',
    answer:
      'DOB comparisons use the shared Age Calculator calendar rules (including leap Februaries).',
  },
  {
    question: 'Can I compare two people’s ages in months and days?',
    answer:
      'Yes—enter months/days with ages, or use dates of birth for calendar months/days.',
  },
  {
    question: 'How do I calculate age difference manually?',
    answer:
      'Order the dates, subtract years/months/days with borrow, or subtract year numbers for a rough gap.',
  },
  {
    question: 'Is an age gap calculator free?',
    answer: 'Yes—this Omega tool is free to use.',
  },
  {
    question: 'Can I calculate the age difference between historical dates?',
    answer: 'Yes—enter any valid pair of birth dates in DOB mode.',
  },
  {
    question: 'What is chronological age difference?',
    answer:
      'The calendar time between two birth moments/dates, not a social or developmental score.',
  },
  {
    question: 'Why is subtracting rounded ages sometimes inaccurate?',
    answer:
      'Someone “30” and someone “25” might be 4 years 1 month or 5 years 11 months apart depending on birthdays.',
  },
  {
    question: 'Can I calculate an age gap using only birth years?',
    answer: 'Yes—results are labeled approximate.',
  },
  {
    question: 'What is the difference between age difference and age ratio?',
    answer:
      'Difference is subtraction (A−B). Ratio is division (A÷B). This calculator reports difference.',
  },
  {
    question: 'Can I calculate the age difference between three people?',
    answer:
      'Not in one pass—compare pairs (1 vs 2, then 1 vs 3, etc.).',
  },
];

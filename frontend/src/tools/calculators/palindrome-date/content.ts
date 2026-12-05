import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-are', label: 'What are palindromes?' },
  { id: 'how-to-use', label: 'How to use this palindrome date finder?' },
  { id: 'why-care', label: 'Why do we care about palindromes?' },
  { id: 'beauty-math', label: 'Palindromic numbers — the beauty in math' },
  { id: 'celebrate', label: 'How can you celebrate palindrome days?' },
  { id: 'palindrome-faq', label: 'FAQs' },
];

export const PD_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a palindrome date?',
    answer:
      'A palindrome date is a calendar day whose digits read the same forward and backward after you write it in a chosen format and remove separators. The property depends on that written form—not on the day alone.',
  },
  {
    question: 'How do you calculate a palindrome date?',
    answer:
      'Format the date (for example DD-MM-YYYY), strip non-digits, reverse the digit string, and compare. Only keep dates that are valid on the Gregorian calendar and fall inside your start–end range.',
  },
  {
    question: 'Are palindrome dates rare?',
    answer:
      'Rarity depends on format and year width. Four-digit DD-MM-YYYY or MM-DD-YYYY matches are sparse because the year is forced by the day/month digits. Two-digit year mode uses shorter strings and different constraints.',
  },
  {
    question: 'Does date format affect palindrome dates?',
    answer:
      'Yes. DD-MM-YYYY, MM-DD-YYYY, and YYYY-MM-DD rearrange the same calendar fields, so the digit string—and therefore the palindrome test—changes.',
  },
  {
    question: 'Can a date be a palindrome in multiple formats?',
    answer:
      'Sometimes. A day can satisfy more than one format’s digit test, but many matches are format-specific. Always state which format you mean.',
  },
  {
    question: 'Can I find palindrome dates in the future?',
    answer:
      'Yes—set the ending date in the future (supported through year 9999). Results update when the range or format changes.',
  },
  {
    question: 'Are two-digit years supported?',
    answer:
      'Yes. Two-digit mode uses year % 100 in the digit string. The century still comes from the real calendar year of each candidate; we do not invent a century from YY alone.',
  },
  {
    question: 'Can leap-year dates be palindrome dates?',
    answer:
      'Only if February 29 exists that year and the formatted digits form a palindrome. Invalid calendar dates are never listed.',
  },
  {
    question:
      'What is the difference between a palindrome number and a palindrome date?',
    answer:
      'A palindrome number is any integer with digit symmetry (like 12321). A palindrome date must also be a real calendar day written in a specific date format.',
  },
  {
    question: 'Example: is 12 February 2021 a palindrome?',
    answer:
      'In DD-MM-YYYY with a four-digit year, 12-02-2021 → 12022021, which is a palindrome. In YYYY-MM-DD that same day is 2021-02-12 → 20210212, which is not.',
  },
  {
    question: 'Example: is 2 December 2021 a palindrome?',
    answer:
      'In YYYY-MM-DD, 2021-12-02 → 20211202 is a palindrome. That is a different calendar day from 12 February 2021.',
  },
  {
    question: 'Why only month 11 in some two-digit modes?',
    answer:
      'For six-digit DDMMYY or YYMMDD palindromes, the middle two digits must mirror—so the month digits are equal, which within 01–12 means month 11.',
  },
  {
    question: 'Does the list show every match?',
    answer:
      'The total count includes every match. The table shows up to 50 rows for readability; Previous/Next still walks the full ordered list.',
  },
  {
    question: 'Are results sorted?',
    answer:
      'Yes—ascending by calendar date (ISO order). Duplicates are not emitted.',
  },
  {
    question: 'Inclusive range?',
    answer:
      'Yes. Matching dates equal to the start or end date are included.',
  },
  {
    question: 'Invalid range message?',
    answer:
      'If the start is after the end, the finder asks you to adjust the range instead of swapping dates silently.',
  },
  {
    question: 'Related Omega tools?',
    answer:
      'Date Calculator, Day Counter, Day of the Year, Leap Year, Month Calculator, and Date to Date when available.',
  },
  {
    question: 'Share Result contents?',
    answer:
      'Range, format, match count, the current highlighted date (formatted + digits), and the page URL.',
  },
  {
    question: 'Reload vs Clear?',
    answer:
      'Reload restores the current calendar year’s Jan 1–Dec 31 defaults. Clear empties the dates without leaving the page.',
  },
  {
    question: 'Timezone handling?',
    answer:
      'Dates are treated as UTC calendar YYYY-MM-DD values so local timezones do not shift the civil day during math.',
  },
  {
    question: 'Separators in the test?',
    answer:
      'Hyphens and other non-digits are removed before the reverse comparison; formatted strings are kept for display.',
  },
  {
    question: 'Ambiguous two-digit years?',
    answer:
      'We never expand YY into a century by itself. Candidates are real years inside your range whose last two digits match the required YY.',
  },
  {
    question: 'Cultural or religious calendars?',
    answer:
      'This tool uses the Gregorian civil calendar only.',
  },
  {
    question: 'Performance on long ranges?',
    answer:
      'Matches are generated from format constraints (not a brute-force day loop), so century-scale ranges stay responsive.',
  },
  {
    question: 'Keyboard accessibility?',
    answer:
      'Native date inputs, radios, and buttons are labeled; the result region updates with aria-live.',
  },
  {
    question: 'Fun Fact card?',
    answer:
      'Collapsible tips about format dependence and why matches are uncommon—examples are format-qualified.',
  },
  {
    question: 'Educational disclaimer?',
    answer:
      'For curiosity and teaching digit symmetry—not an authority on holidays or event naming.',
  },
  {
    question: 'MM-DD-YYYY vs DD-MM-YYYY for 02/12?',
    answer:
      'Those digit orders describe different day/month assignments. Always pick the format you actually write.',
  },
  {
    question: 'Odd-length digit strings?',
    answer:
      'Six-digit (2-digit year) and eight-digit (4-digit year) forms are supported; the middle digit(s) can sit on the axis of symmetry.',
  },
  {
    question: 'Can 00 be a month or day?',
    answer:
      'No—calendar validation rejects impossible month/day values before listing a match.',
  },
  {
    question: 'Embed support?',
    answer:
      'When embed is enabled for the catalog row, the same calculator can load in an iframe with Share/Reload/Clear.',
  },
  {
    question: 'Why show digit pattern hints?',
    answer:
      'So it is obvious which fields enter the palindrome string after you change format or year width.',
  },
];

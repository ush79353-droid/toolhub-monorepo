import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const NUMBERS_TO_WORDS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Numbers to Words Converter?' },
  { id: 'how-convert', label: 'How to Convert Numbers into Words' },
  { id: '0-100', label: 'Number Names from 0 to 100' },
  { id: 'hundreds', label: 'Converting Hundreds into Words' },
  { id: 'thousands', label: 'Converting Thousands into Words' },
  { id: 'millions', label: 'Converting Millions into Words' },
  { id: 'billions', label: 'Converting Billions into Words' },
  { id: 'trillions', label: 'Converting Trillions into Words' },
  { id: 'large', label: 'Writing Large Numbers in English' },
  { id: 'decimals', label: 'Decimal Numbers into Words' },
  { id: 'negative', label: 'Negative Numbers in Words' },
  { id: 'checks', label: 'Numbers to Words for Check Writing' },
  { id: 'dollars', label: 'How to Write Dollar Amounts in Words' },
  { id: 'cents', label: 'How to Write Cents on a Check' },
  { id: 'am-br', label: 'American vs. British Number Naming' },
  { id: 'intl-indian', label: 'International vs. Indian Numbering' },
  { id: 'lakh-crore', label: 'Lakh and Crore Explained' },
  { id: 'hyphen', label: 'Correct Number Hyphenation' },
  { id: 'case', label: 'Lowercase vs. Uppercase Formatting' },
  { id: 'mistakes', label: 'Common Number Writing Mistakes' },
  { id: 'words-vs-digits', label: 'Numbers in Words vs. Digits' },
  { id: 'when', label: 'When Should You Write Numbers as Words?' },
  { id: 'how-to-use', label: 'How to Use This Converter' },
  { id: 'examples', label: 'Number Conversion Examples' },
  { id: 'ntw-faq', label: 'Frequently Asked Questions' },
];

export const NUMBERS_TO_WORDS_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I convert numbers to words?',
    answer:
      'Enter the digits (with optional commas or a decimal). The converter spells the integer in American or British English and reads decimals digit-by-digit or as place values.',
  },
  {
    question: 'How do I write 100 in words?',
    answer: 'one hundred',
  },
  {
    question: 'How do I write 1,000 in words?',
    answer: 'one thousand',
  },
  {
    question: 'How do I write 10,000 in words?',
    answer: 'ten thousand',
  },
  {
    question: 'How do I write 100,000 in words?',
    answer: 'one hundred thousand',
  },
  {
    question: 'How do I write 1 million in words?',
    answer: 'one million',
  },
  {
    question: 'How do I write 1 billion in words?',
    answer: 'one billion (short scale)',
  },
  {
    question: 'How do I write 1 trillion in words?',
    answer: 'one trillion (short scale)',
  },
  {
    question: 'How do I convert decimals into words?',
    answer:
      'Default digit reading: 12.5 → twelve point five. Fractional mode: twelve and five tenths (within documented place limits).',
  },
  {
    question: 'How do I write 123.45 in words?',
    answer: 'one hundred twenty-three point four five',
  },
  {
    question: 'How do I write negative numbers in words?',
    answer: 'Prefix with “minus”, e.g. −125 → minus one hundred twenty-five.',
  },
  {
    question: 'How do I write numbers on a check?',
    answer:
      'Use check-writing mode for an educational amount line such as “One hundred twenty-five dollars and 45/100.” Styles vary by bank and country.',
  },
  {
    question: 'How do I write $1,250 on a check?',
    answer:
      'One thousand two hundred fifty dollars and 00/100 (American English, sentence case).',
  },
  {
    question: 'How do I write cents on a check?',
    answer:
      'Commonly as a fraction of 100 (45/100) or spelled as “forty-five cents.”',
  },
  {
    question:
      'What is the difference between words and check-writing format?',
    answer:
      'Words mode spells the pure number. Check mode adds currency unit names and minor-unit notation for amount lines.',
  },
  {
    question:
      'What is the difference between American and British number writing?',
    answer:
      'British English often inserts “and” before the last tens/ones (one hundred and twenty-five). American English usually omits that “and.”',
  },
  {
    question: 'What is a lakh?',
    answer: 'In Indian numbering, one lakh = 100,000.',
  },
  {
    question: 'What is a crore?',
    answer: 'In Indian numbering, one crore = 10,000,000 (100 lakh).',
  },
  {
    question: 'How do I write 1,00,000 in words?',
    answer:
      'In Indian numbering: one lakh. Internationally the same value is 100,000 → one hundred thousand.',
  },
  {
    question: 'When should I use hyphens in numbers?',
    answer:
      'Compound numbers twenty-one through ninety-nine traditionally use hyphens (twenty-one, forty-five).',
  },
  {
    question: 'Should numbers be written in uppercase?',
    answer:
      'Checks sometimes use uppercase for clarity. Formal prose usually uses sentence case or lowercase depending on style guides.',
  },
  {
    question: 'How do I spell large numbers correctly?',
    answer:
      'Group by thousands (international) or lakh/crore (Indian), name each group, and keep short-scale names (million, billion, trillion) consistent.',
  },
  {
    question: 'How do I convert a number with commas?',
    answer:
      'Enter grouped digits matching your numbering system (1,234,567 or 1,23,45,678). Invalid grouping is rejected.',
  },
  {
    question: 'Can I convert very large numbers?',
    answer:
      'Yes, using exact digit strings/BigInt through the documented short-scale range (up to vigintillion groups). Beyond the limit you get a clear error.',
  },
  {
    question: 'Is writing numbers in words different from using digits?',
    answer:
      'Words are preferred in legal/check contexts and formal prose for clarity; digits are better for tables and calculations.',
  },
];

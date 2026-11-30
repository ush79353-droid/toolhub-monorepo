import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { buildExamplesTable } from './calculation';

export const DOLLARS_IN_WORDS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Dollars in Words Converter?' },
  { id: 'how-convert', label: 'How to Convert Dollars into Words' },
  { id: 'dollars-cents', label: 'How to Write Dollars and Cents' },
  { id: 'examples', label: 'Examples of Amounts Written in Words' },
  { id: 'check', label: 'How to Write Money on a Check' },
  { id: 'zero-cents', label: 'How to Write Amounts with Zero Cents' },
  { id: 'large', label: 'How to Write Large Dollar Amounts' },
  { id: 'decimals', label: 'How to Convert Decimal Amounts into Words' },
  { id: 'currency-fmt', label: 'Currency-Specific Number Formatting' },
  { id: 'eur-gbp', label: 'How to Write Euros and Pounds in Words' },
  { id: 'pkr', label: 'How to Write Pakistani Rupees in Words' },
  { id: 'inr', label: 'How to Write Indian Rupees in Words' },
  { id: 'numbering', label: 'International vs South Asian Numbering' },
  { id: 'plural', label: 'Singular and Plural Currency Names' },
  { id: 'mistakes', label: 'Common Mistakes When Writing Money' },
  { id: 'invoices', label: 'Monetary Amounts for Invoices' },
  { id: 'contracts', label: 'Amounts in Contracts' },
  { id: 'case', label: 'Uppercase vs Lowercase Formatting' },
  { id: 'more-ex', label: 'More Conversion Examples' },
  { id: 'vs-fx', label: 'Currency Conversion vs Currency-to-Words' },
  { id: 'diw-faq', label: 'Frequently Asked Questions' },
];

/** Live examples from the same conversion engine. */
export const DOLLARS_IN_WORDS_EXAMPLES = buildExamplesTable();

export const DOLLARS_IN_WORDS_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I write dollars in words?',
    answer:
      'Enter the amount, keep USD selected, and read the standard words output (for example, 25 → twenty-five dollars).',
  },
  {
    question: 'How do I write dollars and cents in words?',
    answer:
      'Include the cents after the decimal. 25.48 becomes “twenty-five dollars and forty-eight cents” in US English (no “and” inside the number groups).',
  },
  {
    question: 'How do I write $25.48 in words?',
    answer: 'twenty-five dollars and forty-eight cents',
  },
  {
    question: 'How do I write $100 in words?',
    answer: 'one hundred dollars',
  },
  {
    question: 'How do I write $1,000 in words?',
    answer: 'one thousand dollars',
  },
  {
    question: 'How do I write $1,250.75 in words?',
    answer:
      'one thousand two hundred fifty dollars and seventy-five cents',
  },
  {
    question: 'How do I write one million dollars in words?',
    answer: 'one million dollars (for 1000000.00)',
  },
  {
    question: 'How do I write money on a check?',
    answer:
      'Use check-writing format for a title-cased line ending in “Only.” This is a formatting aid—not legal advice about check validity.',
  },
  {
    question: 'How do I write cents as a fraction?',
    answer:
      'Choose fractional cents format: 125.48 → “One Hundred Twenty-Five and 48/100 Dollars.”',
  },
  {
    question: 'How do I write zero cents on a check?',
    answer:
      'Standard words omit cents when they are zero (one thousand dollars). Fractional format can show 00/100.',
  },
  {
    question: 'Should I write dollar amounts in uppercase?',
    answer:
      'Some forms prefer uppercase for clarity. Use the UPPERCASE toggle; it does not change the numeric value.',
  },
  {
    question: 'How do I convert large monetary amounts into words?',
    answer:
      'Enter the full amount (up to 999,999,999,999,999 major units). The engine uses thousand/million/billion/trillion scales internationally.',
  },
  {
    question: 'How do I write Pakistani rupees in words?',
    answer:
      'Select PKR. Optionally use South Asian numbering for lakh/crore wording. Minor unit: paisa/paisas.',
  },
  {
    question: 'How do I write Indian rupees in words?',
    answer:
      'Select INR and South Asian numbering for lakh/crore. Minor unit: paisa/paise.',
  },
  {
    question: 'What is the difference between lakh and million?',
    answer:
      'One lakh = 100,000. One million = 1,000,000 (ten lakh). The numeric value is the same; only grouping/wording differs.',
  },
  {
    question: 'How do I write 1 crore in words?',
    answer:
      'With South Asian numbering, 10000000 → “one crore” (plus currency unit when converting money).',
  },
  {
    question: 'Can I convert euros into words?',
    answer:
      'Yes—select EUR. Unit names become euro/euros and cent/cents. No exchange-rate conversion is applied.',
  },
  {
    question: 'What is the correct plural of penny?',
    answer:
      'For GBP this converter uses “penny” (1) and “pence” (other amounts), matching common British money wording.',
  },
  {
    question: 'Does the converter change currency exchange rates?',
    answer:
      'No. Currency selection only changes major/minor unit names and decimal precision. It is not FX.',
  },
  {
    question: 'How does the converter handle decimal numbers?',
    answer:
      'It parses the decimal string into integer major and minor units. Extra decimals are rejected unless you enable half-up rounding.',
  },
];

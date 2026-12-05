import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'expectations',
    label: 'Expectations, attitudes and the experience of childbirth',
  },
  { id: 'how-to', label: 'How to use the pregnancy countdown calculator' },
  {
    id: 'similar',
    label: 'Our similar countdown tools to due date calendar',
  },
  { id: 'pc-faq', label: 'Frequently Asked Questions' },
];

export const PC_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate the days left until the due date?',
    answer:
      'Note today’s calendar date and the estimated due date, then subtract today from the due date using calendar-day arithmetic. A positive difference is days remaining; zero means the estimated due date is today; a past due date shows an overdue calendar status (not a medical diagnosis).',
  },
  {
    question:
      'How long until my due date if I conceived on 1st of March, 2023?',
    answer:
      'Conception dating and LMP dating are not the same. A conventional educational estimate uses conception + 266 days (about 38 weeks), which for March 1, 2023 is around November 22, 2023. LMP-based dating instead uses LMP + 280 days. Confirm dating with a qualified healthcare professional.',
  },
  {
    question: 'How many weeks is a typical pregnancy?',
    answer:
      'Educational dating commonly uses a 40-week (280-day) estimate measured from the first day of the last menstrual period—not from conception.',
  },
  {
    question: 'Is the estimated due date exact?',
    answer:
      'No. An estimated due date is a calendar estimate. Delivery often occurs before or after that date. This tool is educational only.',
  },
  {
    question:
      'Can I calculate pregnancy weeks from my last menstrual period?',
    answer:
      'Yes. Enter the LMP in From (and optionally a known due date in To). Gestational age is shown as completed weeks plus remaining days from exclusive calendar days between LMP and today.',
  },
  {
    question: 'Can I calculate days remaining until a due date?',
    answer:
      'Yes. Enter the due date in To (with or without LMP). Days remaining use exclusive calendar days from today to the due date.',
  },
  {
    question: 'Does this calculator account for leap years?',
    answer:
      'Yes. All spans use Gregorian date-only UTC calendar arithmetic, so February 29 and month/year boundaries are handled correctly.',
  },
  {
    question: 'Can an ultrasound change my estimated due date?',
    answer:
      'Clinicians may revise pregnancy dating based on ultrasound or other clinical assessment. This calculator does not replace clinical dating.',
  },
];

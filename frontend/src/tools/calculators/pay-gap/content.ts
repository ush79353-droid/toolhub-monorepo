import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PG_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'pg-what', label: 'What is the gender pay gap?' },
  { id: 'pg-equality', label: 'Gender equality and pay gap' },
  { id: 'pg-why-less', label: 'Why do women earn less?' },
  { id: 'pg-why-care', label: 'Why should we care about the gender wage gap?' },
  { id: 'pg-us', label: 'The hidden wage gap in the United States' },
  { id: 'pg-history', label: 'Gender wage gap over time' },
  { id: 'pg-solutions', label: 'What can we do to eliminate the gap?' },
  { id: 'pg-faq', label: 'FAQs' },
];

export const PG_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the gender pay gap?',
    answer:
      'It is usually the percentage difference between average (or median) earnings of men and women, often expressed relative to men’s earnings. This calculator uses GPG = (M − W) / M × 100 for the amounts you enter.',
  },
  {
    question: 'How do you calculate the gender pay gap?',
    answer:
      'GPG = (M − W) / M × 100. Example: M = $60,000 and W = $51,000 → ($9,000 / $60,000) × 100 = 15%. Both amounts must use the same currency and pay frequency.',
  },
  {
    question: 'What is the difference between adjusted and unadjusted pay gaps?',
    answer:
      'Unadjusted gaps compare average earnings without controlling for job characteristics. Adjusted gaps attempt to account for factors such as occupation, hours, experience, or education. Adjusted results depend on which variables and methods are used.',
  },
  {
    question: 'Why does the gender pay gap exist?',
    answer:
      'Research associates aggregate gaps with occupational segregation, industry mix, caregiving and career interruptions, hours worked, promotion and leadership patterns, and historical inequalities—among other structural factors. Causes vary by place and time.',
  },
  {
    question: 'Is the gender pay gap the same as unequal pay?',
    answer:
      'No. An aggregate pay gap measures group average differences. Unequal pay for comparable work is a narrower legal and workplace concept. A positive gap does not by itself prove that two people in the same role are paid differently.',
  },
  {
    question: 'Which country has the smallest gender pay gap?',
    answer:
      'Rankings depend on year, dataset, and methodology. In the OECD unadjusted full-time median series used for this tool’s country reference, some economies report near-zero or even negative gaps in certain years. Always cite the measure and year.',
  },
  {
    question: 'How can the gender pay gap be reduced?',
    answer:
      'Common approaches include pay transparency, regular salary audits, fair hiring and promotion practices, flexible work and caregiving support, leadership diversity, and clear accountability for compensation decisions.',
  },
];

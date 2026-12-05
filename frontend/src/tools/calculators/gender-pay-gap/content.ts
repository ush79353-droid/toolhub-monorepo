import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GPG_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'gpg-smallest', label: 'Who has the smallest gender pay gap?' },
  { id: 'gpg-biggest', label: 'Where is the biggest gender pay gap?' },
  { id: 'gpg-women', label: 'What can women do to fight the gender gap?' },
  {
    id: 'gpg-countries',
    label: 'What can countries do to close the gender wage gap?',
  },
  { id: 'gpg-data', label: 'Gender wage gap data' },
];

export const GPG_FAQS: readonly FAQItem[] = [
  {
    question: 'What does the gender pay gap measure?',
    answer:
      'In this tool it follows the OECD unadjusted measure: the difference between men’s and women’s median earnings as a percentage of men’s median earnings for full-time employees. It is a population statistic, not proof that two people in the same job are paid differently.',
  },
  {
    question: 'How does the calculator convert my salary?',
    answer:
      'If you select Men, W = M × (1 − GPG/100). If you select Women, M = W / (1 − GPG/100). The absolute difference is |M − W|. Changing country updates the default GPG % and currency label; it does not convert your salary amount.',
  },
  {
    question: 'Why do reporting years differ by country?',
    answer:
      'National earnings surveys feed the OECD series on different schedules. Always check the year shown next to a country figure before comparing.',
  },
  {
    question: 'Is a negative pay gap possible?',
    answer:
      'Yes. A negative OECD gap (for example Luxembourg in some years) means women’s median full-time earnings exceeded men’s in that series. The same formulas still apply.',
  },
];

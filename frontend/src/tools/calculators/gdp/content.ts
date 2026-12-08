import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GDP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'gdp-how-to', label: 'How to calculate GDP?' },
  { id: 'gdp-nominal-real', label: 'Nominal GDP and real GDP' },
  { id: 'gdp-global', label: 'GDP in the global context' },
  { id: 'gdp-importance', label: 'Importance and limitations' },
  { id: 'gdp-facts', label: 'Interesting facts' },
  { id: 'gdp-related', label: 'Related calculators' },
  { id: 'gdp-faq', label: 'FAQs' },
];

export const GDP_FAQS: readonly FAQItem[] = [
  {
    question: 'Which GDP approach does this calculator use?',
    answer:
      'The expenditure approach: GDP = C + I + G + (X − M). Production and income approaches are related in theory but need different source data.',
  },
  {
    question: 'Does changing currency convert my amounts?',
    answer:
      'No. Currency is denomination only. Entered numbers stay the same; only the currency label updates. There is no FX conversion in this tool.',
  },
  {
    question: 'Can net exports be negative?',
    answer:
      'Yes. When imports exceed exports, net exports are negative (a trade deficit). GDP still equals C + I + G + NX.',
  },
  {
    question: 'Does this calculate real GDP?',
    answer:
      'No. Real GDP needs base-year prices and quantities (or a deflator). Use the GDP Deflator Formula Calculator with nominal and real GDP values.',
  },
];

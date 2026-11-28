import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BABY_EYE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Baby Eye Color Calculator' },
  { id: 'model', label: '3-allele Mendelian model' },
  { id: 'how', label: 'How the probabilities are calculated' },
  { id: 'baby-eye-faq', label: 'Frequently Asked Questions' },
];

export const BABY_EYE_FAQS: readonly FAQItem[] = [
  {
    question: 'Is this a real genetic prediction?',
    answer:
      'No. Real eye color is polygenic. This tool uses a simplified educational 3-allele Mendelian scheme only.',
  },
  {
    question: 'What do the gene percentage fields mean?',
    answer:
      'They weight which compatible genotypes the calculator assumes for each parent. Defaults match the heterozygous brown-parent mixture shown in the reference (0% brown/brown, 50% brown/green, 50% brown/blue).',
  },
  {
    question: 'Are answers stored?',
    answer: 'No. Share uses the public page URL only.',
  },
];

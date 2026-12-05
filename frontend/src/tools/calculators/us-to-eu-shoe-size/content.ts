import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const USEU_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'shoe-sizes-explained', label: 'Shoe sizes explained' },
  {
    id: 'convert-us-to-eu',
    label: 'How to convert US shoe size to EU',
  },
  {
    id: 'using-us-to-eu',
    label: 'Using US to EU shoe size converter',
  },
  { id: 'more-shoe-size-converters', label: 'More shoe size converters' },
  { id: 'us-eu-shoe-faq', label: 'FAQs' },
];

export const USEU_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I convert US 12 shoe size to EU?',
    answer:
      'It depends whether you mean men’s or women’s US 12. On Omega shoe chart v1, adult US Men 12 ≈ EU 46 (foot length 300 mm). US Women 12 ≈ EU 44 (285 mm). Use Adult mode and enter the matching men’s or women’s field—do not reuse children’s US numbering.',
  },
  {
    question: 'How do I convert EU 37 male shoe size to the US one?',
    answer:
      'Enter Adult EU 37. On this chart that maps to about US Men 5.5 and US Women 7, with foot length 235 mm.',
  },
  {
    question: "What is 7.5 women's European shoe size?",
    answer:
      'If you mean US Women 7.5, Adult mode maps that to about EU 38 on this chart (foot length 240 mm). If you already have an EU label near 37–38, enter the EU field and read the US women’s equivalent.',
  },
  {
    question: 'What is the difference between US and EU shoe sizes?',
    answer:
      'US men’s and women’s scales use different numbers for the same foot. EU sizes use continental numbering loosely tied to Mondopoint-style length. The same foot can be US Men 9 and EU 42.',
  },
  {
    question: "Are men's and women's US shoe sizes the same?",
    answer:
      'No. On this chart women’s labels run about 1.5 sizes higher than men’s for the same millimeter length. Always pick the correct sex-specific field.',
  },
  {
    question: 'How do I convert foot length into EU shoe size?',
    answer:
      'Measure heel to longest toe in cm or inches, enter it under Shoe size, choose Adult or Child, and read the nearest EU (and US) chart row. Measure both feet and size for the longer one.',
  },
  {
    question: 'Are EU shoe sizes the same for men and women?',
    answer:
      'Many EU labels share one continental scale for a given foot length, while US men’s and women’s numbers diverge. Brand lasts and marketing labels still vary—confirm with the maker’s chart.',
  },
  {
    question: 'How accurate are US-to-EU conversions?',
    answer:
      'Charts are approximate retail equivalences. Lasts, width grades, and brand policies differ. Treat results as a guide.',
  },
  {
    question: "Do children's shoe sizes use the same chart as adults?",
    answer:
      'No. Child mode uses a separate kids/youth chart. Switching age group resets incompatible adult fields.',
  },
];

import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const UKUS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'various-shoe-sizing-methods',
    label: 'Various shoe sizing methods',
  },
  {
    id: 'using-uk-to-us',
    label: 'Using UK to US shoe size converter',
  },
  {
    id: 'manual-uk-to-us',
    label: 'How to perform UK to US shoe size on your own',
  },
  { id: 'more-shoe-sizing-tools', label: 'More shoe sizing tools' },
  { id: 'uk-us-shoe-faq', label: 'FAQs' },
];

export const UKUS_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I convert UK 5 size to US shoe size?',
    answer:
      'It depends whether you mean men’s or women’s UK 5. On Omega shoe chart v1, adult UK 5 (men’s column) ≈ US Men 5.5 and US Women 7, with foot length 235 mm. Do not reuse children’s UK numbering for adult conversions.',
  },
  {
    question: 'How do I convert women’s shoe sizes from the UK to the US?',
    answer:
      'Select Adult, enter your known UK men’s-column size or start from US/CA/AU women and read the paired fields. Example: UK 5.5 maps to about US Women 7.5 on this chart. UK women’s retail can also track differently by brand—confirm with the maker’s chart.',
  },
  {
    question: 'How do I convert men’s 11 UK shoe sizes to the US?',
    answer:
      'Enter Adult UK 11. On this chart that maps to about US Men 11.5 and US Women 13, with foot length 295 mm.',
  },
  {
    question: 'What is the difference between UK and US shoe sizes?',
    answer:
      'UK and US use different numbering scales for the same foot length. On the Omega chart, adult US men’s labels run about half a size higher than the UK men’s column for the same mm length. Women’s US labels use a separate scale (~US men + 1.5 on this chart).',
  },
  {
    question: 'Are men’s and women’s shoe sizes converted differently?',
    answer:
      'Yes. The calculator keeps separate US men’s and US women’s columns. Never apply a single offset to both sexes or to children’s sizes.',
  },
  {
    question: 'How do I calculate shoe size from foot length?',
    answer:
      'Measure heel to longest toe in mm or cm (or inches). Enter the length under Foot length, choose Adult or Child, and read the nearest chart row. Measure both feet and size for the longer one.',
  },
  {
    question: 'Are European and UK shoe sizes the same?',
    answer:
      'No. EU and UK use different conventions. Example: Adult UK 8.5 ≈ EU 42 on this chart.',
  },
  {
    question: 'How accurate are international shoe-size conversions?',
    answer:
      'Charts are approximate retail equivalences. Lasts, width grades, and brand policies differ. Treat results as a guide and check the brand’s sizing chart when possible.',
  },
  {
    question: 'Should I choose my shoe size based on foot length?',
    answer:
      'Foot length is a strong starting point, especially with Mondopoint-style labels (JP/CM and Korean mm). Still compare both feet, consider width and sock thickness, and prefer the brand’s fit guide when available.',
  },
  {
    question: 'Do children’s shoe sizes use the same chart as adults?',
    answer:
      'No. Child mode uses a separate kids/youth chart. Switching age group resets incompatible adult fields.',
  },
];

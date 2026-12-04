import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const USUK_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'us-uk-standards',
    label: 'US and UK Shoe size standards',
  },
  {
    id: 'us-to-uk-conversion',
    label: 'US to UK shoe size conversion',
  },
  {
    id: 'using-us-to-uk',
    label: 'Using our US to UK shoe size converter',
  },
  { id: 'other-shoe-size-converters', label: 'Other shoe size converters' },
  { id: 'us-uk-shoe-faq', label: 'FAQs' },
];

export const USUK_FAQS: readonly FAQItem[] = [
  {
    question: 'How do you convert US shoe size 10 to UK shoe size?',
    answer:
      'It depends whether you mean men’s or women’s US 10. On Omega shoe chart v1, adult US Men 10 ≈ UK 9.5 (280 mm). US Women 10 ≈ UK 8 (265 mm). Enter the matching Adult field—do not reuse children’s US numbering.',
  },
  {
    question: 'What is the largest shoe size ever made for human use?',
    answer:
      'Extraordinary custom lasts have been reported far beyond retail charts, but records vary by source and are not standardized. This converter only covers Omega chart v1 adult US Men about 4–14 / UK about 3.5–13.5. For extreme or medical footwear, consult a specialist fitter rather than a retail conversion chart.',
  },
  {
    question: 'What is the difference between US and UK shoe sizes?',
    answer:
      'US and UK use different numbering for the same foot length. On this chart, adult US men’s labels run about half a size higher than the UK / AU men’s column. US women’s labels use a separate scale (~US men + 1.5 here).',
  },
  {
    question: "Are US men's and women's shoe sizes the same?",
    answer:
      'No. Men’s and women’s US numbers for the same foot differ. Always choose the correct sex-specific field.',
  },
  {
    question: 'How do I convert US women\'s shoe sizes to UK?',
    answer:
      'Select Adult, enter US/CA/AU women, and read AU men / UK. Example: US Women 10.5 ≈ UK 8.5 on this chart.',
  },
  {
    question: 'How do I convert children\'s US shoe sizes to UK?',
    answer:
      'Switch to Child mode and enter US child/youth. The kids chart is separate from adult men’s/women’s scales.',
  },
  {
    question: 'Can I convert foot length directly to UK shoe size?',
    answer:
      'Yes. Measure heel to longest toe in cm or inches, enter it under Shoe size, choose Adult or Child, and read the nearest UK (and US) row. Measure both feet and size for the longer one.',
  },
  {
    question: 'Are US-to-UK shoe size conversions exact?',
    answer:
      'No. Charts are approximate retail equivalences. Lasts, width grades, and brand policies differ—confirm with the maker’s chart when possible.',
  },
];

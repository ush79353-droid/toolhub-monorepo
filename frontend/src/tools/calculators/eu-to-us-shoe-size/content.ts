import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const EUUS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'us-vs-eu-sizes',
    label: 'How shoe sizes in the US differ from those in the EU?',
  },
  {
    id: 'calculate-shoe-size',
    label: 'How to calculate your shoe size',
  },
  {
    id: 'convert-eu-to-us',
    label: 'How to convert EU shoe size to US',
  },
  {
    id: 'how-to-use',
    label: 'How to use our EU to US shoe size calculator',
  },
  { id: 'similar-calculators', label: 'Similar Calculators' },
  { id: 'eu-us-shoe-faq', label: 'FAQs' },
];

export const EUUS_FAQS: readonly FAQItem[] = [
  {
    question: "How do men's shoe sizes differ from women's?",
    answer:
      'US men’s and women’s scales use different numbers for the same foot length. On the Omega chart, women’s labels run about 1.5 sizes higher than men’s for the same mm length. That offset is chart-specific—not a universal brand rule.',
  },
  {
    question: 'How do I calculate the US equivalent of an EU size 42 shoe?',
    answer:
      'Select Adult, enter EU 42. On Omega shoe chart v1 that maps to about US Men 9 and US Women 10.5, with foot length 270 mm. Always confirm with the brand’s chart.',
  },
  {
    question: 'What is size 5 shoe in EU?',
    answer:
      'It depends which “5” you mean. Adult US Men 5 ≈ EU 36.5 on this chart; US Women 5.5 ≈ EU 35. Children’s US 5 is a different scale entirely—use Child mode.',
  },
  {
    question: 'How do I measure my foot length?',
    answer:
      'Stand with heel against a wall, mark the longest toe, and measure heel-to-mark in mm or cm. Measure both feet and use the longer one.',
  },
  {
    question: 'How do I convert EU shoe sizes to US women\'s sizes?',
    answer:
      'Enter the EU size in Adult mode and read the US/CA women field. Example: EU 40 → US Women 9 on this chart.',
  },
  {
    question: 'How do I convert EU shoe sizes to US men\'s sizes?',
    answer:
      'Enter the EU size and read US/CA men. Example: EU 40 → US Men 7.5 on this chart.',
  },
  {
    question: 'Are US and EU shoe sizes the same?',
    answer:
      'No. They use different numbering systems. The same foot can be EU 42 and US Men 9.',
  },
  {
    question: 'Do children\'s shoe sizes use the same chart as adults?',
    answer:
      'No. This calculator keeps a separate children’s chart. Switching to Child hides adult men’s/women’s fields.',
  },
  {
    question: 'Can I use centimeters or inches?',
    answer:
      'Yes. Choose mm, cm, or inches under Foot length. Internally the chart anchors on millimeters.',
  },
  {
    question: 'Why do shoe sizes differ between brands?',
    answer:
      'Lasts, width grades, and sizing policies differ. Charts give approximate equivalences—try shoes on or use the maker’s guide when possible.',
  },
  {
    question: 'Should I choose the larger size if I am between sizes?',
    answer:
      'Often yes for comfort, especially if you are between chart rows or prefer thicker socks—but brand fit still rules. The calculator flags nearest-size matches when your foot length sits between rows.',
  },
];

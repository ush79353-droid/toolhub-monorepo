import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { convertTextToWingdings } from './calculation';
import { MAPPING_SOURCE, SUPPORTED_BYTE_RANGE } from './mappings';

export const WD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'wd-what', label: 'What is Wingdings?' },
  {
    id: 'wd-purpose',
    label: 'What is the purpose of the Wingdings font?',
  },
  { id: 'wd-dingbat', label: 'Dingbat fonts beyond Wingdings' },
  { id: 'wd-example', label: 'Wingdings translator — Example' },
  { id: 'wd-reference', label: 'Wingdings character reference' },
  { id: 'wd-faq', label: 'FAQs' },
];

const hello = convertTextToWingdings('HELLO').output;

export const WD_FAQS: readonly FAQItem[] = [
  {
    question: 'Is Wingdings a real language?',
    answer:
      'No. Wingdings is a symbol (dingbat) typeface: each keyboard character selects a pictograph glyph. It is not a natural language with grammar or vocabulary.',
  },
  {
    question: 'How can I write HELLO in Wingdings?',
    answer: `Enter HELLO in Text to Wingdings mode. Using the verified Wingdings 1 → Unicode table, this calculator produces ${hello}. Those are Unicode code points corresponding to the Wingdings glyphs—not an invented emoji cipher.`,
  },
  {
    question: 'How can I translate Wingdings back into English?',
    answer:
      'Paste the Unicode Wingdings-equivalent symbols (or use output from this tool) and select Wingdings to Text. Supported glyphs reverse to their original Latin/Windows bytes.',
  },
  {
    question: 'Can I type a star in Wingdings?',
    answer:
      'Wingdings 1 includes several star-like glyphs at specific byte positions (for example around the black-star and multi-point ranges in the reference table). Availability depends on the Wingdings 1 mapping—not every “star” emoji is a Wingdings character.',
  },
  {
    question: 'Why do Wingdings symbols appear differently on different devices?',
    answer:
      'Legacy pages that set font-family: Wingdings only work when that proprietary font is installed and honored. This translator emits Unicode symbols instead, which render via the viewer’s symbol fonts and may still vary slightly by platform.',
  },
  {
    question: 'Can I copy and paste Wingdings symbols?',
    answer:
      'Yes. Copying from this tool copies Unicode code points. Pasting into apps that expect the Wingdings typeface + Latin bytes is a different encoding path—those apps may not reverse-map Unicode dingbats automatically.',
  },
  {
    question: 'Is Wingdings compatible with Unicode?',
    answer:
      'Historically, Wingdings lived in a private font encoding. Unicode 7.0 added many matching symbols so documents can use portable code points. This tool follows that Unicode repertoire for Wingdings 1.',
  },
  {
    question: 'Does this translator support Wingdings 2 and Wingdings 3?',
    answer: `No. ${SUPPORTED_BYTE_RANGE} Mapping source: ${MAPPING_SOURCE}`,
  },
];

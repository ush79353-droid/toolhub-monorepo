import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { convertToSubscript } from './calculation';

export const SUB_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'sub-def',
    label: 'Definition of subscript: What is a subscript?',
  },
  { id: 'sub-opposite', label: 'What is the opposite of a subscript?' },
  {
    id: 'sub-unavailable',
    label: 'Why are some characters unavailable in subscript?',
  },
  { id: 'sub-how', label: 'How to use our subscript generator' },
  { id: 'sub-when', label: 'When to use subscript' },
  { id: 'sub-faq', label: 'FAQs' },
];

const aSub = convertToSubscript('a');

export const SUB_FAQS: readonly FAQItem[] = [
  {
    question: 'What does subscript mean?',
    answer:
      'Subscript means characters written slightly below the normal baseline, often smaller. In Unicode, dedicated code points such as ₂ or ₙ embed that look in plain text.',
  },
  {
    question: 'What is "a" in subscript?',
    answer: `When Unicode provides a form, “a” becomes “${aSub}” (U+2090). Letters without a dedicated subscript stay as typed.`,
  },
  {
    question: 'What is the opposite of subscript?',
    answer:
      'Superscript—characters raised above the baseline (for example x²). This page includes a complementary Superscript generator section.',
  },
  {
    question: 'How do I write a subscript?',
    answer:
      'Type into this generator and copy the Unicode result, or use your editor’s native subscript command (which usually does not travel as plain Unicode).',
  },
  {
    question: 'How do I type subscript characters on a keyboard?',
    answer:
      'Most keyboards have no dedicated subscript keys. Use this converter, an OS character map, or an equation editor. Digits ₀–₉ are the most widely available Unicode subscripts.',
  },
  {
    question: 'Why are some subscript letters unavailable?',
    answer:
      'Unicode simply does not define a subscript form for every Latin letter. This tool never invents replacements—unsupported letters remain normal.',
  },
  {
    question: 'Can I copy and paste subscript text?',
    answer:
      'Yes. Use the Copy button on the subscript (or superscript) output. The clipboard receives the exact Unicode characters.',
  },
  {
    question: 'Is the Subscript Generator free?',
    answer:
      'Yes. It runs in your browser on Omega Calculators at no charge for standard use.',
  },
  {
    question: 'Does this generator support mathematical symbols?',
    answer:
      'Supported math-related symbols include ₊ ₋ ₌ ₍ ₎ and digits ₀–₉, plus verified subscript letters. Other symbols stay unchanged if Unicode has no pair.',
  },
  {
    question:
      'What is the difference between Unicode subscript and formatted text?',
    answer:
      'Unicode embeds special characters in the string. Formatted subscript (Word, Docs) is styling that often disappears in plain paste. Choose Unicode when you need portable plain text.',
  },
];

import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { convertToSuperscript } from './calculation';

export const SUP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'sup-def',
    label: 'Definition of a superscript: What is a superscript?',
  },
  { id: 'sup-how', label: 'How to do a superscript' },
  {
    id: 'sup-mechanics',
    label: 'The mechanics behind the tool: How to use our Superscript Generator',
  },
  {
    id: 'sup-why',
    label: 'Why do only some characters have a superscript version?',
  },
  {
    id: 'sup-science',
    label: 'How to use superscripts in sciences and academia',
  },
  { id: 'sup-faq', label: 'FAQs' },
];

const two = convertToSuperscript('2');

export const SUP_FAQS: readonly FAQItem[] = [
  {
    question: 'How does a superscript generator work?',
    answer:
      'It maps each supported character to a verified Unicode superscript code point and leaves unsupported characters unchanged. The result is plain text you can copy—not CSS styling.',
  },
  {
    question: 'What is "²" in superscript?',
    answer: `“²” is the Unicode character SUPERSCRIPT TWO (U+00B2). Typing “2” here becomes “${two}”.`,
  },
  {
    question: 'How do I apply superscript formatting?',
    answer:
      'In Word or Google Docs, select text and use Format → Text → Superscript (shortcuts vary). That is editor styling. This tool embeds Unicode characters that travel in plain paste.',
  },
  {
    question: 'Why are some superscript symbols missing?',
    answer:
      'Unicode does not define a superscript form for every letter or symbol. The converter never invents look-alikes—missing mappings stay as typed.',
  },
  {
    question: 'Can I copy and paste superscript text?',
    answer:
      'Yes. Use the Copy button on the superscript (or subscript) output to place exact Unicode on the clipboard.',
  },
  {
    question: 'What is the difference between superscript and subscript?',
    answer:
      'Superscript sits above the baseline (exponents). Subscript sits below (chemical indices). Expand the Subscript section on this page for lowered forms.',
  },
  {
    question: 'Can I use superscripts in mathematical equations?',
    answer:
      'Yes for portable plain-text exponents such as x² or 10⁶. Complex equations may still need MathML, LaTeX, or an equation editor.',
  },
  {
    question: 'Is the Superscript Generator free?',
    answer:
      'Yes. It runs in your browser on Omega Calculators at no charge for standard use.',
  },
  {
    question: 'Does this tool work on mobile?',
    answer:
      'Yes. The page is responsive; conversion is local in the browser. Copy behavior depends on mobile clipboard permissions.',
  },
  {
    question: 'Why do some applications display superscript characters differently?',
    answer:
      'Fonts draw Unicode superscripts differently. Some apps substitute fonts or fall back, so glyphs may look taller, thinner, or missing.',
  },
];

import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { convertToSmallCaps, convertToSuperscript } from './calculation';

export const ST_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'st-what', label: 'What is a small text font?' },
  { id: 'st-copy', label: 'Small text to copy and paste' },
  { id: 'st-how', label: 'How to use small text generator' },
  { id: 'st-faq', label: 'FAQs' },
];

const smallTextSample = convertToSmallCaps('small text');
const helloSuper = convertToSuperscript('Hello');

export const ST_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I make text small?',
    answer:
      'Use this generator to swap Latin letters and digits for Unicode small capitals, superscripts, or subscripts, then copy the result. That changes the characters themselves—not the font size CSS of a webpage. For smaller display size in a document, use your editor’s font-size controls instead.',
  },
  {
    question: 'How do I write "small text" with a small text font?',
    answer: `Type “small text” into the input. Small capitals become “${smallTextSample}”. Superscript becomes “${helloSuper}”-style letters where Unicode provides them. Copy the style you want.`,
  },
  {
    question: 'How do I create a post with small text font?',
    answer:
      'Generate the style you need, copy that output, and paste into Instagram, Facebook, Discord, or another app. Preview first—missing glyphs can look wrong on some devices.',
  },
  {
    question: 'What is the difference between small caps, superscript, and subscript?',
    answer:
      'Small capitals look like short capital letters at roughly x-height. Superscripts sit raised (like exponents). Subscripts sit lowered (like chemical indices). Each uses different Unicode code points with incomplete Latin coverage.',
  },
  {
    question: 'Why do some letters remain unchanged?',
    answer:
      'Unicode does not define a small-capital, superscript, or subscript form for every Latin letter. The generator never invents look-alike characters; unsupported letters stay as typed.',
  },
  {
    question: 'Can I use small text on Instagram?',
    answer:
      'Usually yes—paste Unicode into captions or bios. Appearance depends on Instagram’s fonts on each device. Avoid relying on decorative Unicode for critical accessibility content.',
  },
  {
    question: 'Can I copy and paste Unicode small text?',
    answer:
      'Yes. Each output has its own Copy button. The clipboard receives the exact Unicode characters, not HTML entities.',
  },
  {
    question: 'Does small text work on all devices?',
    answer:
      'No. Support depends on installed fonts and the app. Some letters may fall back or show empty boxes. Always preview on the target platform.',
  },
  {
    question: 'Is the Small Text Generator free?',
    answer:
      'Yes. It runs in your browser on Omega Calculators at no charge for standard use.',
  },
  {
    question: 'Does this generator store my text?',
    answer:
      'Conversion is local in the browser. Omega does not need your text on a server for this transform. Reload or Clear removes the session input.',
  },
];

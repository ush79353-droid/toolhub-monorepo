import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { convertToCensoredText, convertToStrikethrough } from './calculation';

export const SK_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'sk-what', label: 'What is strikethrough text?' },
  { id: 'sk-how', label: 'How strikethrough text works' },
  { id: 'sk-censor', label: 'Why people use censored text' },
  { id: 'sk-use', label: 'How to use strikethrough text generator' },
  {
    id: 'sk-related',
    label: 'Text formatting tools similar to a strikethrough text generator',
  },
  { id: 'sk-faq', label: 'FAQs' },
];

const helloStrike = convertToStrikethrough('Hello');
const helloCensor = convertToCensoredText('Hello World');

export const SK_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I cross out text in Google Docs?',
    answer:
      'In Google Docs, select the text, then Format → Text → Strikethrough, or use the keyboard shortcut Ctrl+Shift+X (Windows/ChromeOS) or ⌘+Shift+X (Mac). That applies document styling—not Unicode combining marks. This generator’s output pastes as characters that already include a strike overlay.',
  },
  {
    question: 'What does redacted mean?',
    answer:
      'Redacted means information was removed or obscured for privacy or spoilers. This tool’s censored output is a visual mask (for example first-letter retention with █). It is not secure redaction—delete sensitive text if it must not be recoverable.',
  },
  {
    question: 'What does a strikethrough look like?',
    answer: `A horizontal line through the letters. In Unicode form, “Hello” becomes “${helloStrike}”. Appearance depends on the font rendering the combining long stroke (U+0336).`,
  },
  {
    question: 'What are the strikethrough shortcuts for popular apps?',
    answer:
      'Google Docs: Ctrl/⌘+Shift+X. Microsoft Word: often Ctrl+D then strikethrough, or the Home ribbon. Slack/Discord Markdown: wrap with ~~tildes~~. Shortcuts vary by app—Unicode paste works where Markdown is not available.',
  },
  {
    question: 'How do I create strikethrough text on Instagram?',
    answer:
      'Instagram captions do not offer a native strikethrough button. Generate Unicode strikethrough here, copy it, and paste into the caption or bio. Preview on your device—some fonts render combining marks unevenly.',
  },
  {
    question: 'Can I copy and paste strikethrough text?',
    answer:
      'Yes. Use each output’s Copy button. The clipboard receives the exact Unicode characters with combining marks (or the censored mask), not CSS styling.',
  },
  {
    question: 'Why does strikethrough look different on some devices?',
    answer:
      'Combining marks are drawn by the viewing font. Some apps substitute fonts or drop marks, so the line may look thicker, thinner, missing, or misaligned.',
  },
  {
    question: 'Is this Strikethrough Text Generator free?',
    answer:
      'Yes. It runs in your browser on Omega Calculators at no charge for standard use.',
  },
  {
    question: 'Does the generator store my text?',
    answer: `Conversion is local in the browser. Omega does not need your text on a server for this transform. Example censor of “Hello World”: “${helloCensor}”. Reload or Clear removes the session input.`,
  },
];

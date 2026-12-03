import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ITALIC_TEXT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is an Italic Text Generator?' },
  { id: 'how-works', label: 'How Does the Italic Text Generator Work?' },
  { id: 'unicode-italic', label: 'What Is Unicode Italic Text?' },
  { id: 'how-to', label: 'How to Make Text Italic Online' },
  { id: 'types', label: 'Different Types of Italic Text' },
  { id: 'italic-vs-cursive', label: 'Italic Text vs Cursive Text' },
  { id: 'unicode-vs-html', label: 'Unicode Italic vs HTML Italic' },
  { id: 'where', label: 'Where Can You Use Italic Unicode Text?' },
  { id: 'display', label: 'Why Do Some Italic Characters Display Differently?' },
  { id: 'limitations', label: 'Limitations of Unicode Text Generators' },
  { id: 'it-faq', label: 'Frequently Asked Questions' },
];

export const ITALIC_TEXT_FAQS: readonly FAQItem[] = [
  {
    question: 'What is an italic text generator?',
    answer:
      'A tool that maps ordinary Latin letters to Unicode mathematical italic or script characters so you can copy and paste styled-looking text.',
  },
  {
    question: 'How can I make italic text online?',
    answer:
      'Type or paste text into this generator, pick a Unicode style, then copy the result into a compatible app.',
  },
  {
    question: 'How do I copy and paste italic text?',
    answer:
      'Use Copy on a style card (or Copy all styles), then paste with your device’s paste shortcut. Clipboard permission may be required.',
  },
  {
    question: 'What is Unicode italic text?',
    answer:
      'Separate code points in the Mathematical Alphanumeric Symbols block that resemble italic letters—not the same as applying an italic font to normal letters.',
  },
  {
    question: 'Is Unicode italic the same as CSS italic?',
    answer:
      'No. CSS font-style: italic only changes presentation. Unicode italic replaces each letter with a different character.',
  },
  {
    question: 'How do I create bold italic text?',
    answer:
      'Choose Mathematical Bold Italic Serif or Mathematical Sans-Serif Bold Italic in this generator.',
  },
  {
    question: 'What is mathematical italic text?',
    answer:
      'Letters from Unicode’s mathematical alphanumeric set, originally meant for math notation, commonly reused for decorative copy-paste text.',
  },
  {
    question: 'What is cursive text?',
    answer:
      'Here, “script” styles use Unicode mathematical script characters that look calligraphic. They are still discrete characters, not handwriting fonts.',
  },
  {
    question: 'What is the difference between italic and cursive?',
    answer:
      'Italic styles slant like italic type; script/cursive styles look more handwritten or calligraphic. Both are Unicode mappings in this tool.',
  },
  {
    question: 'Can I use italic text on Instagram?',
    answer:
      'Often in captions or bios when the platform and fonts support the characters—but support is not guaranteed and can change.',
  },
  {
    question: 'Does italic text work on Facebook?',
    answer:
      'Sometimes in posts or messages. Rendering depends on device fonts; do not rely on it for critical wording.',
  },
  {
    question: 'Can I paste italic text into WhatsApp?',
    answer:
      'Many clients display mathematical italic characters, but appearance and accessibility vary by phone and OS.',
  },
  {
    question: 'Does italic Unicode work in Discord?',
    answer:
      'Often yes in messages. Prefer Discord’s own markdown italics (*text*) for accessible emphasis.',
  },
  {
    question: 'Can I use italic text in a TikTok bio?',
    answer:
      'Possibly if the bio field accepts those characters. Always check the live preview; limits and filters apply.',
  },
  {
    question: 'Why does italic text look different on my phone?',
    answer:
      'Each OS uses different fonts and fallbacks for missing glyphs, so the same Unicode string can look inconsistent.',
  },
  {
    question: 'Why are some letters not converted?',
    answer:
      'Only supported Latin A–Z/a–z map into each alphabet. Digits, punctuation, emoji, and other scripts stay unchanged.',
  },
  {
    question: 'Can I convert numbers into italic?',
    answer:
      'These italic alphabets do not provide dedicated italic digits, so numbers are preserved as ordinary digits.',
  },
  {
    question: 'Does the generator preserve punctuation?',
    answer:
      'Yes. Spaces, punctuation, tabs, and line breaks are kept as entered.',
  },
  {
    question: 'Can I convert multiple lines?',
    answer:
      'Yes. Multiline input is supported and newlines are preserved in every style output.',
  },
  {
    question: 'Is Unicode italic text accessible?',
    answer:
      'Often poorly. Screen readers may spell characters oddly. Prefer semantic HTML/Markdown italics for content that must be accessible.',
  },
  {
    question: 'Can screen readers understand italic Unicode?',
    answer:
      'Behavior varies; many announce unusual “mathematical” letter names instead of normal speech.',
  },
  {
    question: 'Is generated italic text searchable?',
    answer:
      'Search engines and in-app search usually treat these as different characters from plain letters, so matches can fail.',
  },
  {
    question: 'Can I use Unicode italic in a website?',
    answer:
      'You can paste it, but for real web content use <i>, <em>, or CSS. Semantic markup is better for SEO and accessibility.',
  },
  {
    question: 'Why are some italic letters missing?',
    answer:
      'Unicode reserves a few slots (for example mathematical italic h uses a special code point). We map those exceptions correctly; other letters outside Latin stay unmapped.',
  },
  {
    question: 'Is my text stored by the generator?',
    answer:
      'No. Conversion runs in your browser. We do not save your text to MongoDB or send it to third-party APIs. Favorites are stored only in local browser storage if you use them.',
  },
];

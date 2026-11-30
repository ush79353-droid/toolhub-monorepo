import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CURSIVE_FONT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Cursive Font Generator?' },
  { id: 'how-works', label: 'How Does a Cursive Font Generator Work?' },
  { id: 'unicode-cursive', label: 'What Is Unicode Cursive Text?' },
  { id: 'vs-fonts', label: 'Cursive Fonts vs. Unicode Script Characters' },
  { id: 'generate', label: 'How to Generate Cursive Text' },
  { id: 'copy-paste', label: 'How to Copy and Paste Cursive Text' },
  { id: 'instagram', label: 'Cursive Text for Instagram' },
  { id: 'tiktok', label: 'Cursive Text for TikTok' },
  { id: 'facebook', label: 'Cursive Text for Facebook' },
  { id: 'discord', label: 'Cursive Text for Discord' },
  { id: 'messaging', label: 'Cursive Text for Messaging Applications' },
  { id: 'cursive-vs-italic', label: 'Cursive Writing vs. Italic Writing' },
  { id: 'math-script', label: 'Unicode Mathematical Script Explained' },
  { id: 'look-different', label: 'Why Some Cursive Letters Look Different' },
  { id: 'readable', label: 'How to Choose a Readable Cursive Style' },
  { id: 'compat', label: 'Unicode Font Compatibility' },
  { id: 'responsible', label: 'How to Use Decorative Text Responsibly' },
  { id: 'history', label: 'History of Cursive Handwriting' },
  { id: 'uses', label: 'Common Uses of Cursive Text' },
  { id: 'limits', label: 'Limitations of Online Font Generators' },
  { id: 'cf-faq', label: 'Frequently Asked Questions' },
];

export const CURSIVE_FONT_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a cursive font generator?',
    answer:
      'A tool that maps ordinary letters to Unicode script, italic, and decorative lookalikes you can copy—without installing fonts.',
  },
  {
    question: 'How can I turn regular text into cursive?',
    answer:
      'Type into this generator, pick Script or Bold Script, then copy the Unicode output.',
  },
  {
    question: 'How do I copy and paste cursive text?',
    answer:
      'Use each card’s Copy button, or Copy all styles / Copy original at the bottom.',
  },
  {
    question: 'Can I use cursive text on Instagram?',
    answer:
      'Often in bios and captions when the device font supports those glyphs. Support can change and some characters may look different.',
  },
  {
    question: 'Does cursive Unicode work on TikTok?',
    answer:
      'Sometimes in captions or bios. Results depend on the app and device fonts—preview before posting.',
  },
  {
    question: 'Can I use cursive text on Facebook?',
    answer:
      'Many posts accept Unicode script characters, but rendering varies by platform and device.',
  },
  {
    question: 'Can I use Unicode cursive in Discord?',
    answer:
      'Usually in messages. Discord also has Markdown italics (*text*); Unicode script is optional decoration, not the same thing.',
  },
  {
    question: 'Are cursive Unicode letters real fonts?',
    answer:
      'No. They are different Unicode characters that often resemble script. They are not a downloadable TrueType/OpenType font file.',
  },
  {
    question: 'Is Unicode cursive the same as handwriting?',
    answer:
      'No. Mathematical Script symbols approximate a calligraphic look; they are not connected handwriting strokes.',
  },
  {
    question: 'Why do some cursive letters look different?',
    answer:
      'Fonts choose different glyph designs, and some letters use legacy Letterlike Symbols instead of the contiguous math alphabet.',
  },
  {
    question: 'Why are some letters not converted?',
    answer:
      'That style has no mapped glyph (or only partial coverage). Those characters are preserved unchanged.',
  },
  {
    question: 'Can I convert numbers into cursive?',
    answer:
      'Script styles typically leave digits unchanged. Some other styles (bold, monospace, double-struck, circled) map digits.',
  },
  {
    question: 'Can I convert punctuation marks?',
    answer:
      'Most punctuation is preserved. Fullwidth style remaps many ASCII punctuation marks.',
  },
  {
    question: 'Can I convert multiple lines?',
    answer: 'Yes—line breaks are preserved in every style output.',
  },
  {
    question: 'Does cursive text work on every phone?',
    answer:
      'No. Missing font coverage shows as boxes or fallback glyphs on some devices.',
  },
  {
    question: 'Why are some Unicode symbols displayed as boxes?',
    answer:
      'The active font lacks those code points. The text is still there; the device cannot draw it.',
  },
  {
    question: 'Is the cursive font generator free?',
    answer:
      'Yes on Omega Calculators—generate and copy styles in the browser with no account required for basic use.',
  },
  {
    question: 'Do I need to install any fonts?',
    answer:
      'No. Copied characters rely on fonts already available on the destination device.',
  },
  {
    question: 'How do I make bold cursive text?',
    answer:
      'Use Bold Script. That is mathematical bold script—not CSS font-weight on normal letters.',
  },
  {
    question: 'What is the difference between script and italic text?',
    answer:
      'Script uses calligraphic mathematical alphabets; italic uses slanted mathematical italic letters. Neither is connected handwriting.',
  },
  {
    question: 'Can I use decorative text in a username?',
    answer:
      'Only if the service allows those Unicode ranges. Many platforms reject or normalize decorative letters.',
  },
  {
    question: 'Can search engines read Unicode cursive?',
    answer:
      'They may normalize or ignore decorative letters. Do not rely on Unicode styles for important SEO headings.',
  },
  {
    question: 'Can screen readers interpret cursive Unicode?',
    answer:
      'Often poorly—characters may be spelled oddly. Prefer plain text or semantic HTML for accessibility-critical content.',
  },
  {
    question: 'How can I return cursive text to normal text?',
    answer:
      'This tool does not promise lossless reverse conversion; mappings can be ambiguous across styles. Keep your original plain text.',
  },
  {
    question: 'Can I use cursive text in professional documents?',
    answer:
      'Usually avoid Unicode decorative letters in formal docs—use real fonts and semantic formatting instead.',
  },
];

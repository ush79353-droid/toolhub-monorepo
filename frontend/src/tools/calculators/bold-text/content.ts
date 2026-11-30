import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BOLD_TEXT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Bold Text Generator?' },
  { id: 'how-unicode', label: 'How Does Unicode Bold Text Work?' },
  { id: 'vs-regular', label: 'Bold Text vs. Regular Text' },
  { id: 'vs-html', label: 'Unicode Bold vs. HTML Bold' },
  { id: 'serif', label: 'Bold Serif Text' },
  { id: 'sans', label: 'Bold Sans-Serif Text' },
  { id: 'italic', label: 'Italic Unicode Text' },
  { id: 'bold-italic', label: 'Bold Italic Unicode Text' },
  { id: 'script', label: 'Script and Decorative Text' },
  { id: 'fraktur', label: 'Fraktur Text' },
  { id: 'double', label: 'Double-Struck Text' },
  { id: 'mono', label: 'Monospace Text' },
  { id: 'how-to', label: 'How to Use the Bold Text Generator' },
  { id: 'copy', label: 'How to Copy Bold Unicode Text' },
  { id: 'instagram', label: 'How to Make Bold Text for Instagram' },
  { id: 'facebook', label: 'How to Use Bold Text on Facebook' },
  { id: 'discord', label: 'Using Unicode Text in Discord' },
  { id: 'bios', label: 'Bold Text for Social Media Bios' },
  { id: 'display', label: 'Why Some Unicode Fonts Do Not Display Correctly' },
  { id: 'compat', label: 'Unicode Text Compatibility' },
  { id: 'a11y', label: 'Unicode Text Accessibility' },
  { id: 'when-not', label: 'When Not to Use Decorative Unicode Text' },
  { id: 'usernames', label: 'Bold Text for Usernames' },
  { id: 'problems', label: 'Common Unicode Font Problems' },
  { id: 'tips', label: 'Tips for Choosing Readable Text Styles' },
  { id: 'bt-faq', label: 'Frequently Asked Questions' },
];

export const BOLD_TEXT_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a bold text generator?',
    answer:
      'A tool that maps ordinary letters and digits to Unicode mathematical or decorative lookalikes you can copy and paste.',
  },
  {
    question: 'How does Unicode bold text work?',
    answer:
      'It replaces characters with code points from blocks such as Mathematical Alphanumeric Symbols. Apps render those glyphs if their fonts support them.',
  },
  {
    question: 'How do I make bold text?',
    answer:
      'Type into this generator, pick a bold style (serif or sans), then copy the output.',
  },
  {
    question: 'Can I copy and paste bold text?',
    answer:
      'Yes—each style has a Copy button. The clipboard receives real Unicode characters, not CSS styling.',
  },
  {
    question: 'Does Unicode bold text work on Instagram?',
    answer:
      'Often in bios and captions, but support can change and some characters may fail moderation or look different on devices.',
  },
  {
    question: 'How do I make bold text for Facebook?',
    answer:
      'Generate a style here, copy it, and paste into a post or comment. Results depend on Facebook’s font support.',
  },
  {
    question: 'Can I use bold Unicode text in Discord?',
    answer:
      'Usually in messages. Discord also has Markdown **bold**; Unicode is optional decoration, not the same as Markdown.',
  },
  {
    question: 'What is the difference between Unicode bold and HTML bold?',
    answer:
      'HTML/CSS bold keeps the same letters with richer font weight. Unicode bold changes the characters themselves to different code points.',
  },
  {
    question: 'Does Unicode bold text work in WhatsApp?',
    answer:
      'Often yes for messages. WhatsApp also supports *italic* and *bold* Markdown-like markers separately.',
  },
  {
    question: 'Can I use bold text in usernames?',
    answer:
      'Only if the platform allows those Unicode ranges. Many services reject decorative letters.',
  },
  {
    question: 'Why do some bold characters look different?',
    answer:
      'Fonts choose different glyph designs for mathematical alphanumeric characters across operating systems.',
  },
  {
    question: 'Why are some characters not converted?',
    answer:
      'The style has no mapped glyph (punctuation, CJK, emoji, or unsupported case). Those characters are preserved unchanged.',
  },
  {
    question: 'Can Unicode bold text contain numbers?',
    answer:
      'Yes for styles that define digit maps (bold serif/sans, monospace, double-struck, circled). Italic styles typically leave digits unchanged.',
  },
  {
    question: 'Does the generator support emojis?',
    answer:
      'Emojis are preserved. They are not “bolded” because emoji are separate characters.',
  },
  {
    question: 'Can I convert multiline text?',
    answer: 'Yes—line breaks are preserved in every style output.',
  },
  {
    question: 'Can I make bold italic text?',
    answer:
      'Yes—use Bold Italic Serif or Bold Italic Sans-Serif.',
  },
  {
    question: 'What is the difference between serif and sans-serif bold text?',
    answer:
      'Serif styles include small stroke endings; sans-serif styles are more geometric. Both are Unicode math alphabets here.',
  },
  {
    question: 'What is Fraktur text?',
    answer:
      'A blackletter-style Unicode alphabet often used for decorative headings—not a historical Fraktur typesetting engine.',
  },
  {
    question: 'What is double-struck text?',
    answer:
      'Blackboard-bold style letters (and digits) commonly seen in mathematics for number sets.',
  },
  {
    question: 'Is Unicode bold text accessible?',
    answer:
      'Often poorly. Screen readers may spell characters oddly. Prefer semantic HTML bold for accessible emphasis.',
  },
  {
    question: 'Does bold Unicode text affect SEO?',
    answer:
      'Search engines may normalize or ignore decorative letters. Do not rely on Unicode styles for important page headings.',
  },
  {
    question: 'Can I convert special characters?',
    answer:
      'Only when a mapping exists. Most punctuation and symbols pass through unchanged.',
  },
  {
    question: 'Is Unicode bold text safe to copy?',
    answer:
      'Copying is safe as text. Always review how it looks and sounds in the destination app before publishing.',
  },
  {
    question: 'Why does text appear as boxes on some devices?',
    answer:
      'Missing font coverage. The device cannot draw those Unicode glyphs.',
  },
  {
    question: 'Can I convert bold text back to normal text?',
    answer:
      'Not reliably in this tool. Reverse mapping can be ambiguous across styles, so lossless undo is not promised.',
  },
];

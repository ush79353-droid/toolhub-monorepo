import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const UNDERLINE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is an Underline Text Generator?' },
  { id: 'how-unicode', label: 'How Unicode Underline Text Works' },
  { id: 'vs-css', label: 'Unicode vs CSS Underlining' },
  { id: 'how-generate', label: 'How to Generate Copyable Underlined Text' },
  { id: 'continuous', label: 'Continuous Underline' },
  { id: 'separated', label: 'Separated Underline' },
  { id: 'double', label: 'Double Underline' },
  { id: 'wavy', label: 'Wavy Underline' },
  { id: 'dotted', label: 'Dotted Underline' },
  { id: 'copy-paste', label: 'How to Copy and Paste' },
  { id: 'social', label: 'Using Underlined Text in Social Media' },
  { id: 'messaging', label: 'Messaging Applications' },
  { id: 'bios', label: 'Usernames and Bios' },
  { id: 'documents', label: 'Documents' },
  { id: 'web', label: 'Hyperlinks and Web Text' },
  { id: 'combining', label: 'Unicode Combining Marks' },
  { id: 'compat', label: 'Compatibility Limitations' },
  { id: 'screen-readers', label: 'Screen Readers' },
  { id: 'a11y', label: 'Accessibility' },
  { id: 'word', label: 'Microsoft Word' },
  { id: 'docs', label: 'Google Docs' },
  { id: 'discord', label: 'Discord' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'facebook', label: 'Facebook' },
  { id: 'devices', label: 'Why It Looks Different Across Devices' },
  { id: 'vs-bold', label: 'Underline vs Bold vs Italic' },
  { id: 'when-not', label: 'When Not to Use Decorative Underlines' },
  { id: 'normalize', label: 'Unicode Normalization' },
  { id: 'multilingual', label: 'Multilingual Underline Text' },
  { id: 'problems', label: 'Common Problems and Solutions' },
  { id: 'underline-faq', label: 'Frequently Asked Questions' },
];

export const UNDERLINE_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I underline text?',
    answer:
      'For documents, use the editor’s native underline. For copyable decorative text in chats or bios, generate Unicode combining-mark underlines with this tool and paste the result.',
  },
  {
    question: 'How do I generate copyable underlined text?',
    answer:
      'Type or paste into the generator. Five Unicode styles update live. Use Copy on a card or Copy all styles.',
  },
  {
    question: 'Can I copy and paste underlined text?',
    answer:
      'Yes—outputs are real Unicode strings. Destination apps may normalize, strip, or render marks differently.',
  },
  {
    question: 'How do I underline text on Instagram?',
    answer:
      'Generate a style here, copy it, and paste into a caption or bio. Instagram does not guarantee identical underline rendering on every device.',
  },
  {
    question: 'How do I underline text on Facebook?',
    answer:
      'Paste Unicode underlined text into posts or comments where special characters are allowed. Results vary by client.',
  },
  {
    question: 'How do I underline text in Discord?',
    answer:
      'Paste generated Unicode text into a message. Discord also supports Markdown __underline__ for native formatting when you want semantic underline instead of decorative marks.',
  },
  {
    question: 'How do I underline text in WhatsApp?',
    answer:
      'WhatsApp uses *bold*, _italic_, and ~strike~ markdown—not Unicode underlines. Decorative Unicode underlines may still paste but are unreliable.',
  },
  {
    question: 'How do I underline text in a bio?',
    answer:
      'Copy a generated style and paste into the bio field. Character limits count combining marks, so underlined text uses more of the limit.',
  },
  {
    question: 'Can I underline a username?',
    answer:
      'Only if the platform allows combining marks in usernames. Many services reject or strip them.',
  },
  {
    question: 'How do I create a continuous underline?',
    answer:
      'Use Continuous Underline. It applies U+0332 to letters and ordinary spaces. Exact continuity still depends on the font.',
  },
  {
    question: 'How do I create a separated underline?',
    answer:
      'Use Separated Underline. Spaces stay unmarked so underlines break between words.',
  },
  {
    question: 'How do I double underline text?',
    answer: 'Use Double Underline (combining double low line, U+0333).',
  },
  {
    question: 'How do I create wavy underline text?',
    answer: 'Use Wavy Underline (combining tilde below, U+0330).',
  },
  {
    question: 'How do I create dotted underline text?',
    answer: 'Use Dotted Underline (combining dot below, U+0323).',
  },
  {
    question: 'What is Unicode underline text?',
    answer:
      'Ordinary characters plus combining marks drawn under the baseline. It travels with the text as characters, not as rich-text styling.',
  },
  {
    question: 'What are Unicode combining marks?',
    answer:
      'Characters that attach to a preceding base character (for example underlines, accents, or dots below).',
  },
  {
    question: 'Does Unicode underline work everywhere?',
    answer:
      'No. Support depends on fonts, OS, and apps. Never assume identical looks across platforms.',
  },
  {
    question: 'Why does the underline look different on my phone?',
    answer:
      'Mobile fonts position combining marks differently. Some apps clip or flatten marks.',
  },
  {
    question: 'Why are some characters not underlined correctly?',
    answer:
      'Complex scripts, emoji sequences, or fonts without mark glyphs can fail to position underlines cleanly.',
  },
  {
    question: 'Can I underline numbers?',
    answer: 'Yes—digits receive the same combining marks as letters.',
  },
  {
    question: 'Can I underline punctuation?',
    answer: 'Yes, when punctuation is treated as an eligible grapheme.',
  },
  {
    question: 'Can I underline emojis?',
    answer:
      'The tool attaches marks to emoji graphemes, but many fonts ignore or misplace them under emoji.',
  },
  {
    question: 'Can I underline multiple lines?',
    answer:
      'Yes. Line breaks are preserved and are never given underline marks.',
  },
  {
    question: 'Does underlining affect character count?',
    answer:
      'Yes. Each combining mark counts toward many platform limits even if it looks like decoration.',
  },
  {
    question: 'Is Unicode underline accessible?',
    answer:
      'Often poorly. Screen readers may announce marks oddly or ignore them. Prefer native underline or semantic emphasis in documents.',
  },
  {
    question: 'What is the difference between Unicode and HTML underlining?',
    answer:
      'HTML/CSS underline is presentation on normal characters. Unicode underline embeds combining characters into the string itself.',
  },
  {
    question: 'How do I underline text in Google Docs?',
    answer:
      'Select text and use Format → Text → Underline (or Ctrl/Cmd+U). That is preferable to pasting decorative Unicode for documents.',
  },
  {
    question: 'How do I underline text in Microsoft Word?',
    answer:
      'Use Word’s Underline command. Paste Unicode only when you specifically need portable combining-mark text.',
  },
  {
    question: 'Why is the underline separated between letters?',
    answer:
      'Fonts draw each combining mark under its base letter. Continuous mode also marks spaces to reduce gaps between words.',
  },
  {
    question: 'How do I remove Unicode underline marks?',
    answer:
      'Paste into a plain-text editor that strips combining marks, or regenerate from the original input kept separately in this tool.',
  },
];

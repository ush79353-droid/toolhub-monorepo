import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const UPSIDE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is Upside-Down Text?' },
  { id: 'how-works', label: 'How the Generator Works' },
  { id: 'unicode', label: 'Unicode Upside-Down Characters' },
  { id: 'normal-vs-reversed', label: 'Normal vs Reversed Text' },
  { id: 'why-reversed', label: 'Why Reversed Looks More Natural' },
  { id: 'how-flip', label: 'How to Flip Text Upside Down' },
  { id: 'copy-paste', label: 'How to Copy and Paste' },
  { id: 'messages', label: 'Using Upside-Down Text in Messages' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'facebook', label: 'Facebook' },
  { id: 'discord', label: 'Discord' },
  { id: 'whatsapp', label: 'WhatsApp' },
  { id: 'usernames', label: 'Usernames' },
  { id: 'bios', label: 'Bios' },
  { id: 'captions', label: 'Captions' },
  { id: 'alphabet', label: 'Upside-Down Alphabet Chart' },
  { id: 'numbers', label: 'Upside-Down Numbers' },
  { id: 'punctuation', label: 'Upside-Down Punctuation' },
  { id: 'mapping', label: 'Unicode Character Mapping' },
  { id: 'limits', label: 'Why Some Letters Cannot Flip Exactly' },
  { id: 'vs-mirrored', label: 'Vs Mirrored Text' },
  { id: 'vs-backward', label: 'Vs Backward Text' },
  { id: 'compat', label: 'Compatibility Across Devices' },
  { id: 'emoji', label: 'How Emojis Behave' },
  { id: 'multilingual', label: 'Multilingual Support' },
  { id: 'a11y', label: 'Accessibility Considerations' },
  { id: 'restore', label: 'How to Restore Normal Text' },
  { id: 'problems', label: 'Common Unicode Text Problems' },
  { id: 'examples', label: 'Upside-Down Text Examples' },
  { id: 'creative', label: 'Creative Uses' },
  { id: 'upside-faq', label: 'Frequently Asked Questions' },
];

export const UPSIDE_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I type upside down?',
    answer:
      'Use this generator: type normally, choose Reversed or Normal, then copy the Unicode output. Phones do not include a built-in upside-down keyboard for most apps.',
  },
  {
    question: 'How do I turn text upside down?',
    answer:
      'Paste or type your text, pick a text-order mode, and copy the live result. Reversed mode is usually best for readable flips.',
  },
  {
    question: 'Can I copy and paste upside-down text?',
    answer:
      'Yes. The output is real Unicode. Destination apps may still normalize or reject some characters.',
  },
  {
    question: 'What is an upside-down text generator?',
    answer:
      'A tool that substitutes visually similar Unicode characters (and optionally reverses order) so text looks flipped when pasted elsewhere.',
  },
  {
    question: 'Is upside-down text real Unicode?',
    answer:
      'Yes—lookalike code points from various Unicode blocks, not a CSS rotate transform.',
  },
  {
    question: 'How does the generator work?',
    answer:
      'It segments graphemes, maps known characters through a verified table, preserves unsupported clusters, and optionally reverses each line.',
  },
  {
    question: 'What is the difference between normal and reversed text?',
    answer:
      'Normal maps characters in place. Reversed maps then reverses grapheme order per line so the string reads more naturally when turned upside down.',
  },
  {
    question: 'How do I flip a sentence upside down?',
    answer:
      'Enter the sentence, select Reversed, then copy. Punctuation such as ! and ? maps to ¡ and ¿ when supported.',
  },
  {
    question: 'Can I flip numbers upside down?',
    answer:
      'Many digits have lookalikes (for example 6↔9). Digits without a good flip stay unchanged.',
  },
  {
    question: 'Can I flip punctuation?',
    answer:
      'Common marks like ! ? . ( ) [ ] { } are mapped where reliable Unicode equivalents exist.',
  },
  {
    question: 'How do I make an upside-down question mark?',
    answer: 'Type ? — the generator maps it to ¿ in the output.',
  },
  {
    question: 'How do I make an upside-down exclamation mark?',
    answer: 'Type ! — the generator maps it to ¡.',
  },
  {
    question: 'How do I write upside-down letters?',
    answer:
      'Generate them here from ordinary Latin letters. There is no single “upside-down alphabet” block covering every letter perfectly.',
  },
  {
    question: 'How do I type upside down on a phone?',
    answer:
      'Generate on the web tool, copy, and paste into the mobile app. Do not rely on CSS-rotated screenshots if you need selectable text.',
  },
  {
    question: 'How do I use upside-down text on Instagram?',
    answer:
      'Copy the result into a caption or bio. Character limits count every code point, including lookalikes.',
  },
  {
    question: 'How do I use upside-down text on Facebook?',
    answer:
      'Paste into posts or comments where special characters are allowed. Rendering may differ by client.',
  },
  {
    question: 'Can I use upside-down text on Discord?',
    answer:
      'Usually yes in messages. Server name and nickname rules may reject unusual characters.',
  },
  {
    question: 'Can I use upside-down text in WhatsApp?',
    answer:
      'Often yes in chats. Status and profile fields may restrict or normalize text.',
  },
  {
    question: 'Can I create an upside-down username?',
    answer:
      'Only if the platform allows those Unicode characters. Many services require plain letters.',
  },
  {
    question: 'Can I write an upside-down bio?',
    answer:
      'Often yes—bios are more permissive than usernames. Keep a plain backup.',
  },
  {
    question: 'Does upside-down text work everywhere?',
    answer:
      'No. Fonts, OS versions, and moderation filters vary. Never assume universal support.',
  },
  {
    question: 'Why do some characters look different?',
    answer:
      'Substitutes are lookalikes from different scripts and symbol blocks, not rotated originals.',
  },
  {
    question: 'Why are some letters not flipped?',
    answer:
      'Unicode has no reliable upside-down equivalent for every letter. Those graphemes are preserved unchanged.',
  },
  {
    question: 'Can I convert emojis?',
    answer:
      'Emoji sequences are preserved as grapheme clusters. They are not rotated.',
  },
  {
    question: 'Does the generator support multiple lines?',
    answer:
      'Yes. Each line is transformed independently so paragraph order stays stable.',
  },
  {
    question: 'How do I reverse upside-down text?',
    answer:
      'There is no perfect automatic restore for every lookalike. Keep the original input, or paste into this tool again only if you still have the plain source.',
  },
  {
    question: 'Is upside-down text the same as mirrored text?',
    answer:
      'No. Mirroring flips left–right; upside-down lookalikes approximate a 180° turn plus optional reversal.',
  },
  {
    question: 'Does upside-down text affect accessibility?',
    answer:
      'Yes—screen readers may announce odd characters or spell lookalikes poorly. Prefer plain text for important information.',
  },
  {
    question: 'How can I return upside-down text to normal?',
    answer:
      'Use your saved original. Mapping is not always reversible one-to-one (for example o maps to o).',
  },
  {
    question: 'Is the upside-down text generator free?',
    answer:
      'Yes on Omega Calculators—run it in the browser with no account required for basic use.',
  },
];

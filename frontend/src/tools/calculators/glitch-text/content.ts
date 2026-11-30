import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GLITCH_TEXT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Glitch Text Generator?' },
  { id: 'what-glitch', label: 'What Is Glitch Text?' },
  { id: 'zalgo', label: 'What Is Zalgo Text?' },
  { id: 'how-unicode', label: 'How Unicode Glitch Text Works' },
  { id: 'combining', label: 'What Are Combining Characters?' },
  { id: 'make', label: 'How to Make Glitch Text' },
  { id: 'how-to', label: 'How to Use the Glitch Text Generator' },
  { id: 'types', label: 'Different Types of Glitch Text' },
  { id: 'light-heavy', label: 'Light vs. Heavy Glitch Effects' },
  { id: 'directions', label: 'Above, Middle, and Below Text Distortion' },
  { id: 'copy', label: 'How to Copy and Paste Glitch Text' },
  { id: 'discord', label: 'Glitch Text for Discord' },
  { id: 'social', label: 'Glitch Text for Social Media' },
  { id: 'gaming', label: 'Glitch Text for Gaming Profiles' },
  { id: 'writing', label: 'Glitch Text for Creative Writing' },
  { id: 'vs-fonts', label: 'Unicode Glitch Text vs. Font Effects' },
  { id: 'devices', label: 'Why Glitch Text Looks Different Across Devices' },
  { id: 'removed', label: 'Why Some Platforms Remove Combining Marks' },
  { id: 'a11y', label: 'Glitch Text and Accessibility' },
  { id: 'readable', label: 'Tips for Creating Readable Glitch Text' },
  { id: 'problems', label: 'Common Glitch Text Problems' },
  { id: 'remove', label: 'How to Remove Glitch Effects from Text' },
  { id: 'gt-faq', label: 'Frequently Asked Questions' },
];

export const GLITCH_TEXT_FAQS: readonly FAQItem[] = [
  {
    question: 'What is glitch text?',
    answer:
      'Ordinary letters decorated with Unicode combining marks so the glyphs look corrupted or stacked vertically.',
  },
  {
    question: 'What is Zalgo text?',
    answer:
      'A popular name for heavily marked Unicode “creepy” text that overflows above and below the baseline.',
  },
  {
    question: 'How does a glitch text generator work?',
    answer:
      'It keeps each base grapheme and appends combining marks chosen from above, middle, and below pools according to your settings.',
  },
  {
    question: 'How do I make glitch text?',
    answer:
      'Type text, pick a style and intensity, then copy the preview. Use Regenerate for a new random variation.',
  },
  {
    question: 'Can I copy and paste glitch text?',
    answer:
      'Yes—Copy glitch text places the Unicode string on the clipboard. Some apps may strip marks on paste.',
  },
  {
    question: 'Does glitch text work on Discord?',
    answer:
      'Often in messages, but Discord or clients may normalize or limit extreme combining sequences.',
  },
  {
    question: 'Can I use glitch text on Instagram?',
    answer:
      'Sometimes in captions or bios. Support is inconsistent; preview on mobile before relying on it.',
  },
  {
    question: 'Does glitch text work on TikTok?',
    answer:
      'Possibly in captions. Many platforms sanitize decorative Unicode—results are not guaranteed.',
  },
  {
    question: 'Can I use glitch text in gaming usernames?',
    answer:
      'Usually no. Most game platforms reject or strip combining marks in names.',
  },
  {
    question: 'Is glitch text a font?',
    answer:
      'No. It is still Unicode text. Appearance depends on fonts that include combining marks.',
  },
  {
    question: 'What are Unicode combining characters?',
    answer:
      'Marks that attach to a preceding base character—accents, overlays, and underlines that stack visually.',
  },
  {
    question: 'Why does glitch text extend above and below letters?',
    answer:
      'Above and below combining marks are drawn outside the normal letter box, creating tall stacks.',
  },
  {
    question: 'Why does glitch text look different on my phone?',
    answer:
      'Different OS fonts and rendering engines place combining marks differently.',
  },
  {
    question: 'Can glitch text crash an application?',
    answer:
      'Extremely long combining sequences have historically stressed some renderers. This tool caps marks and output size.',
  },
  {
    question: 'Why does glitch text disappear on some platforms?',
    answer:
      'Moderation filters or Unicode normalization may remove or flatten combining marks.',
  },
  {
    question: 'Can I control the glitch intensity?',
    answer:
      'Yes—use the 0–100 slider. 0 returns the original text; higher values add more marks (bounded).',
  },
  {
    question: 'Can I generate different glitch styles?',
    answer:
      'Yes—Classic, Zalgo, Light, Heavy, Underline, Overline, Strikethrough, and Custom.',
  },
  {
    question: 'Can I add glitch marks only above text?',
    answer: 'Yes—choose Overline Glitch or Custom with only “above” enabled.',
  },
  {
    question: 'Can I add glitch marks only below text?',
    answer: 'Yes—choose Underline Glitch or Custom with only “below” enabled.',
  },
  {
    question: 'How do I remove glitch text effects?',
    answer:
      'Use the original text panel, or strip combining marks in an editor. This tool does not reverse arbitrary pasted Zalgo.',
  },
  {
    question: 'Does glitch text support emojis?',
    answer:
      'Emojis are treated as graphemes and can receive marks; results vary widely by platform.',
  },
  {
    question: 'Can I use glitch text in a username?',
    answer:
      'Often rejected. Prefer plain ASCII/Unicode letters for accounts.',
  },
  {
    question: 'Is this glitch text generator free?',
    answer:
      'Yes on Omega Calculators for browser-side generation without installing fonts.',
  },
  {
    question: 'Can glitch text affect readability?',
    answer:
      'Yes—heavy distortion is decorative. Keep important information in plain text.',
  },
  {
    question: 'How do I copy glitch text without losing formatting?',
    answer:
      'Copy the Unicode string (not a screenshot). Line breaks are preserved when that option is on.',
  },
];

import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'mt-what',
    label: 'What is mirror writing? Why should I mirror a text?',
  },
  {
    id: 'mt-manual',
    label: 'How do I mirror text without a mirror text generator?',
  },
  { id: 'mt-example', label: 'The mirror text converter — Example' },
  { id: 'mt-use', label: 'How to use our Mirror Text Generator' },
  { id: 'mt-apps', label: 'Applications of mirror text' },
  { id: 'mt-faq', label: 'FAQs' },
];

export const MT_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I mirror text in Word?',
    answer:
      'Insert a text box, type your text, then use Shape Format → Rotate → Flip Horizontal (or Flip Vertical). That is a layout flip, separate from Unicode reverse/mirror strings.',
  },
  {
    question: 'Can I mirror text messages in WhatsApp?',
    answer:
      'Copy the generator output and paste into WhatsApp. Appearance depends on whether the font supports any special mirrored glyphs you used.',
  },
  {
    question: 'How do I write the word ambulance in mirror writing?',
    answer:
      'Character reverse yields “ecnabulma”. Visual vehicle lettering is designed to read correctly in a rear-view mirror—that is a layout/font effect, not the same as string reversal.',
  },
  {
    question: 'How can I read mirror writing?',
    answer:
      'For simple reversed text, reverse the character order again. Visually mirrored glyphs may need mental remapping or a second transform.',
  },
  {
    question: 'Can I mirror text online for free?',
    answer:
      'Yes—this tool runs in the browser at no charge and updates as you type.',
  },
  {
    question: 'Does mirror text work on Instagram?',
    answer:
      'You can paste generated text into captions/bios. Support for uncommon Unicode characters varies by device and font.',
  },
  {
    question: 'Can I mirror numbers and special characters?',
    answer:
      'Digits reverse in order. Pair symbols such as ()[]{}<>/\\ flip via the mirror map; letters without a defined pair are preserved.',
  },
  {
    question: 'What is the difference between mirror text and reverse text?',
    answer:
      'Reverse text only reorders graphemes. Mirror-character modes also substitute selected characters with Unicode counterparts that look flipped.',
  },
  {
    question: 'Does the mirror text generator support emojis?',
    answer:
      'Yes—grapheme-safe processing keeps emoji intact. They typically have no mirror substitute and are preserved.',
  },
  {
    question: 'Can I copy mirrored text to my phone?',
    answer:
      'Use Copy (or the actions bar) to place the result on the clipboard, then paste into any app.',
  },
];

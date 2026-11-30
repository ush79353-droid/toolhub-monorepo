import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const REVERSE_TEXT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Reverse Text Generator?' },
  { id: 'how-works', label: 'How Does Text Reversal Work?' },
  { id: 'online', label: 'How to Reverse Text Online' },
  { id: 'word', label: 'How to Reverse a Word' },
  { id: 'sentence', label: 'How to Reverse a Sentence' },
  { id: 'word-order', label: 'How to Reverse Word Order' },
  { id: 'letters', label: 'How to Reverse Letters Within Words' },
  { id: 'vs-back', label: 'Reverse Text vs. Backward Text' },
  { id: 'vs-mirror', label: 'Reverse Text vs. Mirror Text' },
  { id: 'palindrome', label: 'What Is a Palindrome?' },
  { id: 'pal-ex', label: 'Examples of Palindromes' },
  { id: 'pal-check', label: 'How to Check a Palindrome' },
  { id: 'lines', label: 'How to Reverse Multiple Lines' },
  { id: 'numbers', label: 'How to Reverse Numbers' },
  { id: 'unicode', label: 'Unicode and Text Reversal' },
  { id: 'emoji', label: 'Why Some Emoji Break' },
  { id: 'rtl', label: 'How Right-to-Left Text Works' },
  { id: 'uses', label: 'Common Uses of Reverse Text' },
  { id: 'games', label: 'Reverse Text for Word Games' },
  { id: 'lang', label: 'Reverse Text for Language Exercises' },
  { id: 'prog', label: 'Reverse Text for Programming' },
  { id: 'test', label: 'Reverse Text for Testing' },
  { id: 'creative', label: 'Reverse Text for Creative Writing' },
  { id: 'how-to-use', label: 'How to Use This Generator' },
  { id: 'rt-faq', label: 'Frequently Asked Questions' },
];

export const REVERSE_TEXT_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I reverse text online?',
    answer:
      'Paste text into the Reverse Text Generator, pick a mode (entire text, word order, etc.), and copy the live result—processing runs in your browser.',
  },
  {
    question: 'How do I reverse a word?',
    answer: 'Use “Reverse entire text.” Calculator → rotaluclaC.',
  },
  {
    question: 'How do I reverse a sentence?',
    answer:
      'Entire-text mode reverses the full character sequence: Hello World → dlroW olleH.',
  },
  {
    question: 'How do I reverse the order of words?',
    answer:
      'Choose “Reverse word order.” I love programming → programming love I.',
  },
  {
    question: 'How do I reverse letters in each word?',
    answer: 'Hello World → olleH dlroW while word order stays the same.',
  },
  {
    question: 'How do I reverse multiple lines?',
    answer:
      '“Reverse line order” flips lines; “Reverse each line” flips characters inside every line.',
  },
  {
    question: 'How do I reverse numbers?',
    answer:
      'Digits mode reverses digit runs (123456 → 654321) and keeps them as text, including leading zeros.',
  },
  {
    question: 'What is backward text?',
    answer:
      'Usually means the same as reversing character order so the string reads end-to-start.',
  },
  {
    question: 'What is mirror text?',
    answer:
      'Often means flipping glyph shapes left-to-right. That differs from simply reversing order; our mirror mode is a limited decorative mapping.',
  },
  {
    question: 'Is reverse text the same as mirror writing?',
    answer:
      'No. Order reversal keeps the same letters; mirror writing changes shapes. Full Unicode mirroring is not guaranteed.',
  },
  {
    question: 'What is a palindrome?',
    answer:
      'Text that matches forward and backward under a chosen normalization (case, spaces, punctuation).',
  },
  {
    question: 'How do I check if a word is a palindrome?',
    answer:
      'Enable the palindrome checker. Defaults ignore case, spaces, and punctuation.',
  },
  {
    question: 'Is racecar a palindrome?',
    answer: 'Yes.',
  },
  {
    question: 'Is madam a palindrome?',
    answer: 'Yes.',
  },
  {
    question:
      'What is the difference between reversing words and reversing letters?',
    answer:
      'Word-order mode reorders whole words. Letters-in-words mode flips characters inside each word.',
  },
  {
    question: 'Can I reverse text containing emoji?',
    answer:
      'Yes—grapheme-aware reversal keeps ZWJ sequences together when Intl.Segmenter is available.',
  },
  {
    question: 'Can I reverse Arabic or Urdu text?',
    answer:
      'You can reverse the logical string. Visual RTL rendering may look different from LTR expectations—test carefully.',
  },
  {
    question: 'Can I reverse text without losing punctuation?',
    answer:
      'Entire-text and line modes keep punctuation as characters. Sentence-order mode uses a simple .!? splitter with known limits.',
  },
  {
    question: 'Can I copy the reversed text?',
    answer: 'Yes—use Copy reversed or the comparison panel copy control.',
  },
  {
    question: 'Can I download reversed text?',
    answer: 'Yes—Download TXT saves UTF-8 as omega-reversed-text.txt.',
  },
  {
    question: 'Does reversing text change its meaning?',
    answer:
      'Usually yes for natural language; it is mainly for play, teaching, and testing.',
  },
  {
    question: 'Can I reverse an entire paragraph?',
    answer: 'Yes. Multiline input is supported within the documented length limit.',
  },
  {
    question: 'How do I reverse text using JavaScript?',
    answer:
      'Prefer grapheme segmentation (Intl.Segmenter) then reverse the array—avoid [...str] alone for complex emoji when Segmenter exists.',
  },
  {
    question: 'How do I reverse a string in Python?',
    answer:
      's[::-1] reverses Unicode code points; for grapheme clusters use a grapheme library when emoji accuracy matters.',
  },
  {
    question: 'Does the tool store my entered text?',
    answer:
      'Transformations run in your browser and are not sent to a reverse-text API. Sharing copies text locally via your device share sheet or clipboard; site analytics may still apply at the page level.',
  },
];

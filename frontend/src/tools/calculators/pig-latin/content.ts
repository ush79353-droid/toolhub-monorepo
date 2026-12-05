import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PIG_LATIN_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is Pig Latin?' },
  { id: 'how-works', label: 'How Does Pig Latin Work?' },
  { id: 'rules', label: 'Pig Latin Rules' },
  { id: 'clusters', label: 'Consonant Clusters' },
  { id: 'vowels', label: 'Vowel-Starting Words' },
  { id: 'how-to-use', label: 'How to Use the Translator' },
  { id: 'examples', label: 'English-to-Pig-Latin Examples' },
  { id: 'sentences', label: 'Translating Complete Sentences' },
  { id: 'mistakes', label: 'Common Pig Latin Mistakes' },
  { id: 'games', label: 'Pig Latin and Language Games' },
  { id: 'reverse', label: 'Can Pig Latin Be Translated Back?' },
  { id: 'pig-faq', label: 'Frequently Asked Questions' },
];

export const PIG_LATIN_FAQS: readonly FAQItem[] = [
  {
    question: 'What is Pig Latin?',
    answer:
      'Pig Latin is a playful English word game that rearranges letters and adds a suffix. It is not a natural language and is not Latin.',
  },
  {
    question: 'How do you translate English into Pig Latin?',
    answer:
      'For consonant-starting words, move the leading consonant cluster to the end and add “ay.” For vowel-starting words, keep the word and add a suffix such as “way.”',
  },
  {
    question: 'What are the basic Pig Latin rules?',
    answer:
      'This tool’s default: move the full initial consonant cluster + “ay”; vowel words get a chosen suffix (way/yay/ay); initial “y” counts as a consonant.',
  },
  {
    question: 'How do you say hello in Pig Latin?',
    answer: 'With the default rules: Hello → Ellohay.',
  },
  {
    question: 'How do you say goodbye in Pig Latin?',
    answer: 'Goodbye → Oodbyegay (cluster “g”, then “oodbye” + “g” + “ay”).',
  },
  {
    question: 'How do you say thank you in Pig Latin?',
    answer: 'Thank you → Ankthay ouyay.',
  },
  {
    question: 'How do you translate words beginning with vowels?',
    answer:
      'Leave the word intact and append your vowel suffix. Default is “way” (apple → appleway). You can switch to “yay” or “ay.”',
  },
  {
    question: 'How do you translate consonant clusters?',
    answer:
      'Move the whole leading cluster, not just the first letter—string → ingstray, school → oolschay.',
  },
  {
    question: 'How does Pig Latin handle the letter Y?',
    answer:
      'Here, initial “y” is a consonant (yellow → ellowyay). Later “y” can act as a vowel boundary (myth → ythmay). Other conventions exist.',
  },
  {
    question: 'Can I translate complete sentences?',
    answer:
      'Yes. The translator processes each word while trying to keep spaces, line breaks, and punctuation.',
  },
  {
    question: 'Does the translator preserve punctuation?',
    answer:
      'By default yes. You can turn punctuation preservation off in settings.',
  },
  {
    question: 'Does Pig Latin preserve capitalization?',
    answer:
      'When enabled, ALL-CAPS stays upper, title case keeps a leading capital, and lowercase stays lower.',
  },
  {
    question: 'Is Pig Latin a real language?',
    answer:
      'No. It is a recreational coded form of English, not a spoken community language with grammar of its own.',
  },
  {
    question: 'Is Pig Latin related to Latin?',
    answer:
      'Only by nickname. It does not teach classical Latin vocabulary or grammar.',
  },
  {
    question: 'Who invented Pig Latin?',
    answer:
      'Origins are unclear and folkloric. Variants appeared in English-speaking play long before modern websites.',
  },
  {
    question: 'Why is it called Pig Latin?',
    answer:
      'The name is humorous—suggesting a mock “foreign” code. It is not an official linguistic designation.',
  },
  {
    question: 'What does “ay” mean in Pig Latin?',
    answer:
      'It is the usual ending attached after a moved consonant cluster. It is not a Latin inflection.',
  },
  {
    question: 'What is the difference between “way” and “yay”?',
    answer:
      'Both are common suffixes for vowel-starting words. This tool lets you pick; results differ only for those words.',
  },
  {
    question: 'Can Pig Latin be translated back into English?',
    answer:
      'Often you can guess, but reverse mapping is ambiguous (different originals can collide). This page does not claim perfect reversibility.',
  },
  {
    question: 'Can I copy Pig Latin text?',
    answer: 'Yes—use Copy translation after text appears in the output panel.',
  },
  {
    question: 'Can I download my translation?',
    answer:
      'Yes—Download TXT saves UTF-8 content as pig-latin-translation.txt.',
  },
  {
    question: 'Does the translator work on mobile?',
    answer:
      'Yes. The Omega Calculators shell is responsive; the textarea and output scale for phones and tablets.',
  },
  {
    question: 'Can children learn Pig Latin?',
    answer:
      'Many children enjoy it as a game. Use age-appropriate text and remember it is for fun, not formal language study.',
  },
  {
    question: 'How do you translate names into Pig Latin?',
    answer:
      'The same letter rules apply (Sam → Amsay). Capitalization options keep a leading capital when enabled.',
  },
  {
    question: 'What happens to numbers and symbols?',
    answer:
      'Digit-only or symbol-only tokens are left unchanged. Letters inside mixed tokens follow the word rules when applicable.',
  },
  {
    question: 'How do you translate hyphenated words?',
    answer:
      'By default each hyphenated segment is translated separately (well-known → ellway-ownknay).',
  },
  {
    question: 'Can the translator handle paragraphs?',
    answer:
      'Yes, including line breaks, within a large character limit. Extremely long pastes may be rejected rather than silently truncated.',
  },
  {
    question: 'Does Pig Latin have an official spelling system?',
    answer:
      'No single official standard exists. Document which convention you use—this tool’s defaults are listed in the settings and guide.',
  },
];

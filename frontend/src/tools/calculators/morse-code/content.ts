import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MORSE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'morse-what', label: 'What is Morse code?' },
  {
    id: 'morse-send',
    label: 'Morse code translation: how to send a message the old way',
  },
  {
    id: 'morse-table',
    label: 'Morse code decoded from dots and dashes to letters and numbers',
  },
  { id: 'morse-how-to', label: 'How to use Morse code translator' },
  {
    id: 'morse-examples',
    label: 'Translate Morse code to English: examples of famous messages',
  },
  { id: 'morse-faq', label: 'FAQs' },
];

export const MORSE_FAQS: readonly FAQItem[] = [
  {
    question: 'What are the components of Morse code?',
    answer:
      'Dots (short signals), dashes (long signals), short gaps inside a letter, longer gaps between letters, and the longest gaps between words. This translator writes letter gaps as spaces and word gaps as “/”.',
  },
  {
    question: 'How do you write SOS in Morse code?',
    answer:
      'SOS is ... --- ... (three dots, three dashes, three dots). It is the classic distress signal.',
  },
  {
    question: 'Can you translate Morse code into English?',
    answer:
      'Yes. Choose Morse → English, separate letters with spaces and words with “/”, and the tool decodes each known sequence.',
  },
  {
    question: 'What is the difference between a dot and a dash?',
    answer:
      'A dot lasts one timing unit; a dash lasts three. In audio mode the tone length follows that 1:3 ratio.',
  },
  {
    question: 'What is an S in Morse code?',
    answer: 'S is three dots: ...',
  },
  {
    question: 'What is an O in Morse code?',
    answer: 'O is three dashes: ---',
  },
  {
    question: 'How do you separate words in Morse code?',
    answer:
      'In timed Morse, a word gap is seven units. This translator uses an explicit slash (/) between words so boundaries stay unambiguous in text.',
  },
  {
    question: 'Can Morse code represent numbers?',
    answer:
      'Yes. Digits 0–9 each have a fixed International Morse sequence (for example 1 is .---- and 5 is .....).',
  },
  {
    question: 'Can Morse code be played as audio?',
    answer:
      'Yes. Play converts the Morse sequence into short and long tones with standard element, letter, and word gaps. Choose Slow, Normal, or Fast timing.',
  },
];

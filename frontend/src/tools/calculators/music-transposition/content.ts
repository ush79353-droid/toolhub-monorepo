import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { INTERVAL_OPTIONS } from './types';

export const MT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'mt-what', label: 'What does transpose mean in music?' },
  { id: 'mt-how', label: 'How to use the music transposition calculator' },
  { id: 'mt-interval', label: 'How to transpose music by interval' },
  { id: 'mt-key', label: 'How to transpose music by key' },
  { id: 'mt-accidentals', label: 'What are sharps and flats?' },
  { id: 'mt-examples', label: 'Practical transposition examples' },
  { id: 'mt-faq', label: 'FAQs' },
];

export const INTERVAL_TABLE = INTERVAL_OPTIONS.filter((o) => o.semitones <= 12);

export const MT_FAQS: readonly FAQItem[] = [
  {
    question: 'How do you transpose music?',
    answer:
      'Move every pitch by the same interval (or by the distance between two keys) so relative intervals stay intact while the absolute pitch level changes.',
  },
  {
    question: 'How do you transpose music for instruments?',
    answer:
      'Many wind instruments are transposing: written C sounds as a different concert pitch (for example B♭ clarinet sounds a major second lower). Convert between concert and written pitch with a fixed interval for that instrument.',
  },
  {
    question: 'How do you transpose music for clarinet?',
    answer:
      'A B♭ clarinet sounds a major second (2 semitones) lower than written. To write a concert C for B♭ clarinet, write D. An A clarinet sounds a minor third lower than written.',
  },
  {
    question: 'How do you transpose music from E flat to B flat?',
    answer:
      'E♭ to B♭ is a perfect fourth down (or perfect fifth up). Apply −5 or +7 semitones consistently to every note, then respell for the destination key.',
  },
  {
    question: 'What is transposition in music theory?',
    answer:
      'A uniform pitch shift that preserves contour and intervallic structure of a melody, chord sequence, or piece.',
  },
  {
    question: 'What is the difference between a semitone and a tone?',
    answer:
      'A semitone is one half step. A tone (whole step) is two semitones.',
  },
  {
    question: 'How do I transpose a song to a higher key?',
    answer:
      'Choose an upward interval or a higher target key and shift every note by that same amount.',
  },
  {
    question: 'How do I transpose a song to a lower key?',
    answer:
      'Choose Down with an interval, or a lower target key; the calculator applies a negative semitone shift.',
  },
  {
    question: 'How do I transpose chords?',
    answer:
      'Transpose each chord root (and all chord tones) by the same interval. The Chord Transposer tool is specialized for full chord qualities.',
  },
  {
    question: 'How do sharps and flats affect transposition?',
    answer:
      'They name pitch classes. After shifting, spelling follows the destination key’s sharp/flat preference so results stay readable.',
  },
  {
    question: 'What is a perfect fifth?',
    answer: 'Seven semitones (for example C to G).',
  },
  {
    question: 'What is a major third?',
    answer: 'Four semitones (for example C to E).',
  },
  {
    question: 'Can I transpose multiple notes simultaneously?',
    answer:
      'Yes. Set How many notes and enter each pitch; all receive the same signed interval.',
  },
  {
    question: 'How does transposition work between musical keys?',
    answer:
      'Measure the semitone distance between tonics (shortest path), apply that shift to every note, and spell with the target key’s accidental preference.',
  },
];

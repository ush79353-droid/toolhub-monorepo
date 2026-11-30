import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const WPM_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Words per Minute Calculator?' },
  { id: 'what-wpm', label: 'What Does WPM Mean?' },
  { id: 'how-calc', label: 'How to Calculate Words per Minute' },
  { id: 'formula', label: 'Words per Minute Formula' },
  { id: 'speaking-speed', label: 'How to Calculate Speaking Speed' },
  { id: 'reading-speed', label: 'How to Calculate Reading Speed' },
  { id: 'avg-speak', label: 'What Is an Average Speaking Speed?' },
  { id: 'avg-read', label: 'What Is an Average Reading Speed?' },
  { id: 'speak-tiers', label: 'Slow vs. Average vs. Fast Speaking' },
  { id: 'read-tiers', label: 'Slow vs. Average vs. Fast Reading' },
  { id: 'read-500', label: 'How Long to Read 500 Words?' },
  { id: 'read-1000', label: 'How Long to Read 1,000 Words?' },
  { id: 'read-2000', label: 'How Long to Read 2,000 Words?' },
  { id: 'speak-500', label: 'How Long to Speak 500 Words?' },
  { id: 'speak-1000', label: 'How Long to Speak 1,000 Words?' },
  { id: 'words-5', label: 'Words in a 5-Minute Speech' },
  { id: 'words-10', label: 'Words in a 10-Minute Speech' },
  { id: 'words-15', label: 'Words in a 15-Minute Speech' },
  { id: 'words-20', label: 'Words in a 20-Minute Speech' },
  { id: 'words-30', label: 'Words in a 30-Minute Speech' },
  { id: 'presentation', label: 'How to Estimate Presentation Duration' },
  { id: 'public', label: 'How to Estimate Public Speaking Time' },
  { id: 'reading-time', label: 'How to Calculate Reading Time' },
  { id: 'improve-read', label: 'How to Improve Reading Speed' },
  { id: 'improve-speak', label: 'How to Improve Speaking Pace' },
  { id: 'vs', label: 'Reading vs. Speaking Speed' },
  { id: 'factors-read', label: 'Factors Affecting Reading Speed' },
  { id: 'factors-speak', label: 'Factors Affecting Speaking Speed' },
  { id: 'examples', label: 'WPM Examples' },
  { id: 'mistakes', label: 'Common WPM Calculation Mistakes' },
  { id: 'wpm-faq', label: 'Frequently Asked Questions' },
];

export const WPM_FAQS: readonly FAQItem[] = [
  {
    question: 'What is WPM?',
    answer:
      'Words per minute—the average number of words spoken or read in one minute at a steady pace.',
  },
  {
    question: 'How do I calculate words per minute?',
    answer: 'WPM = word count ÷ time in minutes (or words × 60 ÷ seconds).',
  },
  {
    question: 'What is the average speaking speed?',
    answer:
      'This calculator’s Average speaking preset is 130 WPM—an illustrative default, not a clinical standard.',
  },
  {
    question: 'What is the average reading speed?',
    answer:
      'The Average reading preset here is 200 WPM. Real silent reading rates vary widely by language, text, and skill.',
  },
  {
    question: 'How many words per minute is normal speaking?',
    answer:
      'Conversational speech often falls roughly near 120–150 WPM; this tool’s Slow/Average/Fast presets are 100 / 130 / 160.',
  },
  {
    question: 'Is 100 WPM slow for speaking?',
    answer:
      'Relative to this calculator’s presets, yes—100 WPM is the Slow speaking option, useful for careful delivery.',
  },
  {
    question: 'Is 130 WPM a good speaking speed?',
    answer:
      'It is a solid middle preset for many presentations. Clear diction and pauses often matter more than hitting an exact WPM.',
  },
  {
    question: 'Is 160 WPM fast for speaking?',
    answer:
      'It matches this tool’s Fast speaking preset. Audiences may need extra clarity cues at that pace.',
  },
  {
    question: 'Is 200 WPM a good reading speed?',
    answer:
      'It is this tool’s Average reading preset for adult English prose estimates—not a target everyone must hit.',
  },
  {
    question: 'How long does it take to read 500 words?',
    answer: 'At 200 WPM: 500 ÷ 200 = 2.5 minutes (2 min 30 sec).',
  },
  {
    question: 'How long does it take to read 1,000 words?',
    answer: 'At 200 WPM: 5 minutes. At 170 WPM ≈ 5 min 53 sec; at 230 WPM ≈ 4 min 21 sec.',
  },
  {
    question: 'How long does it take to read 2,000 words?',
    answer: 'At 200 WPM: 10 minutes.',
  },
  {
    question: 'How long does it take to speak 1,000 words?',
    answer:
      'At 130 WPM ≈ 7 min 42 sec. At 100 WPM = 10 min; at 160 WPM = 6 min 15 sec.',
  },
  {
    question: 'How many words are in a 5-minute speech?',
    answer: 'At 130 WPM: 5 × 130 = 650 words (before extra pauses).',
  },
  {
    question: 'How many words are in a 10-minute speech?',
    answer: 'At 130 WPM: 1,300 words; at 140 WPM: 1,400 words.',
  },
  {
    question: 'How many words are in a 15-minute speech?',
    answer: 'At 130 WPM: 1,950 words.',
  },
  {
    question: 'How many words are in a 20-minute speech?',
    answer: 'At 130 WPM: 2,600 words.',
  },
  {
    question: 'How many words are in a 30-minute speech?',
    answer: 'At 130 WPM: 3,900 words.',
  },
  {
    question: 'How do I calculate speaking duration?',
    answer: 'Minutes = words ÷ speaking WPM. Multiply by 60 for seconds.',
  },
  {
    question: 'How do I calculate reading duration?',
    answer: 'Minutes = words ÷ reading WPM, using your chosen reading preset or custom speed.',
  },
  {
    question: 'How do I calculate WPM from seconds?',
    answer: 'WPM = (words × 60) ÷ seconds.',
  },
  {
    question: 'How do I convert reading time into minutes?',
    answer:
      'Divide total seconds by 60, or use the formatted result (for example 7 min 42 sec ≈ 7.70 minutes).',
  },
  {
    question: 'How many words can I speak in one minute?',
    answer: 'About equal to your speaking WPM—130 words at the Average preset.',
  },
  {
    question: 'How many words can I read in five minutes?',
    answer: 'At 200 WPM: 1,000 words.',
  },
  {
    question: 'How many words can I read in ten minutes?',
    answer: 'At 200 WPM: 2,000 words.',
  },
  {
    question: 'What is a good speed for public speaking?',
    answer:
      'Many speakers aim near a clear 120–140 WPM with intentional pauses. Rehearse with a timer rather than chasing a single number.',
  },
  {
    question: 'How can I improve my speaking speed?',
    answer:
      'Practice aloud, mark pauses, cut filler, and adjust script length to the slot—not only talk faster.',
  },
  {
    question: 'How can I improve my reading speed?',
    answer:
      'Build vocabulary, reduce subvocalization where helpful, and practice on appropriately difficult text; comprehension still comes first.',
  },
  {
    question: 'Why do reading and speaking speeds differ?',
    answer:
      'Silent reading usually outpaces spoken delivery because speech needs breath, articulation, and audience pacing.',
  },
  {
    question: 'Can I use a WPM calculator for presentations?',
    answer:
      'Yes—estimate duration from script length, or reverse-estimate words for a fixed slot, then add pause buffers in the advanced speech panel.',
  },
];

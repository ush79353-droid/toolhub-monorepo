import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SPEAKING_TIME_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Speaking Time Calculator?' },
  { id: 'how-works', label: 'How Does It Work?' },
  { id: 'words-to-time', label: 'Convert Words to Speaking Time' },
  { id: 'minutes-to-words', label: 'Convert Minutes to Words' },
  { id: 'formula', label: 'Speaking Time Formula' },
  { id: 'wpm', label: 'What Is Words Per Minute?' },
  { id: 'good-speed', label: 'What Is a Good Speaking Speed?' },
  { id: 'presentation', label: 'Average Presentation Speed' },
  { id: 'conversation', label: 'Average Conversational Speed' },
  { id: 'clarity', label: 'Pace and Clarity' },
  { id: 'vs-reading', label: 'Speech vs Reading Duration' },
  { id: 'estimate', label: 'How to Estimate Speech Length' },
  { id: 'five', label: 'Prepare a Five-Minute Speech' },
  { id: 'ten', label: 'Words in a Ten-Minute Presentation' },
  { id: 'fifteen', label: 'Words in a Fifteen-Minute Speech' },
  { id: 'thirty', label: 'Words in a Thirty-Minute Presentation' },
  { id: 'factors', label: 'Factors Affecting Speaking Time' },
  { id: 'pauses', label: 'How Pauses Affect Duration' },
  { id: 'public', label: 'Estimate Time for Public Speaking' },
  { id: 'how-to-use', label: 'How to Use This Calculator' },
  { id: 'words-table', label: 'Words-to-Time Table' },
  { id: 'minutes-table', label: 'Minutes-to-Words Table' },
  { id: 'improve', label: 'Improve Speech Timing' },
  { id: 'examples', label: 'Practical Examples' },
  { id: 'st-faq', label: 'Frequently Asked Questions' },
];

export const SPEAKING_TIME_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a speaking time calculator?',
    answer:
      'A tool that estimates how long a script takes to deliver at a chosen words-per-minute rate, or how many words fit a time slot.',
  },
  {
    question: 'How do I calculate speaking time?',
    answer: 'Minutes = words ÷ WPM. Multiply by 60 for seconds.',
  },
  {
    question: 'How many words can I speak in one minute?',
    answer:
      'At 140 WPM, about 140 words. Your natural pace may be slower or faster.',
  },
  {
    question: 'How many words fit into a five-minute speech?',
    answer: 'At 140 WPM: 5 × 140 = 700 words (before extra pauses).',
  },
  {
    question: 'How many words fit into a ten-minute speech?',
    answer: 'At 140 WPM: 1,400 words.',
  },
  {
    question: 'How many words fit into a fifteen-minute speech?',
    answer: 'At 140 WPM: 2,100 words.',
  },
  {
    question: 'How many words fit into a twenty-minute presentation?',
    answer: 'At 140 WPM: 2,800 words.',
  },
  {
    question: 'How many words fit into a thirty-minute speech?',
    answer: 'At 140 WPM: 4,200 words.',
  },
  {
    question: 'How long does it take to speak 500 words?',
    answer: 'At 140 WPM: about 3 min 34 sec.',
  },
  {
    question: 'How long does it take to speak 1,000 words?',
    answer: 'At 140 WPM: about 7 min 9 sec.',
  },
  {
    question: 'How long does it take to speak 1,500 words?',
    answer: 'At 140 WPM: about 10 min 43 sec.',
  },
  {
    question: 'How long does it take to speak 2,000 words?',
    answer: 'At 140 WPM: about 14 min 17 sec.',
  },
  {
    question: 'How long does it take to speak 3,000 words?',
    answer: 'At 140 WPM: about 21 min 26 sec.',
  },
  {
    question: 'What is a normal speaking speed?',
    answer:
      'Conversational English often lands near 120–160 WPM; presentations are commonly planned around 120–150 WPM. Presets here are planning aids.',
  },
  {
    question: 'Is 140 WPM a good presentation pace?',
    answer:
      'It is a common planning default for clear presentations. Rehearse and adjust for your audience.',
  },
  {
    question: 'Is 180 WPM too fast?',
    answer:
      'It can feel rushed for complex material. Use the planner warning as a cue to cut words or extend time.',
  },
  {
    question: 'How does speaking speed affect speech duration?',
    answer: 'Higher WPM shortens duration for the same word count (time = words / WPM).',
  },
  {
    question: 'Can I calculate speaking time from pasted text?',
    answer:
      'Yes—paste mode counts words client-side and estimates duration at your selected WPM.',
  },
  {
    question: 'How do I convert minutes into words?',
    answer: 'Words ≈ minutes × WPM.',
  },
  {
    question: 'How do I convert words into seconds?',
    answer: 'Seconds = (words / WPM) × 60.',
  },
  {
    question: 'How can I calculate the speaking speed needed for a deadline?',
    answer: 'Required WPM ≈ words ÷ available minutes (before extra pauses).',
  },
  {
    question: 'Should I include pauses when estimating speech time?',
    answer:
      'Yes for realism. Use delivery adjustments for pause-per-minute, fixed pauses, and intro/closing time.',
  },
  {
    question: 'How accurate are speaking time estimates?',
    answer:
      'They assume a steady WPM. Live delivery varies with nerves, Q&A, and slides.',
  },
  {
    question: 'How can I improve public speaking pace?',
    answer:
      'Rehearse with a timer, mark pause points, and cut filler so you can stay near your target WPM.',
  },
  {
    question: 'What is the difference between reading speed and speaking speed?',
    answer:
      'Silent reading is usually faster than spoken delivery. Do not use reading WPM for speaking plans.',
  },
  {
    question: 'How many words should a wedding speech contain?',
    answer:
      'Often 3–7 minutes (roughly 420–980 words at 140 WPM). Confirm the event’s time limit.',
  },
  {
    question: 'How many words should a school presentation contain?',
    answer:
      'Follow the assignment length. At 140 WPM, 5 minutes ≈ 700 words before pauses.',
  },
  {
    question: 'How can I shorten a speech to fit a time limit?',
    answer:
      'Cut examples, tighten sentences, or raise pace slightly—prefer editing over rushing.',
  },
  {
    question: 'How can I estimate narration time for a video?',
    answer:
      'Treat the script like a speech: words ÷ WPM, then add breathing and edit pauses.',
  },
  {
    question: 'What factors cause speaking speed to vary?',
    answer:
      'Language, topic complexity, audience, nerves, accents, and intentional dramatic pauses.',
  },
];

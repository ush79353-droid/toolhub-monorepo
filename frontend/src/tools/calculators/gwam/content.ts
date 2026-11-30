import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GWAM_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is the GWAM Calculator?' },
  { id: 'meaning', label: 'What Does GWAM Mean?' },
  { id: 'gross', label: 'What Is Gross Words Per Minute?' },
  { id: 'how-calc', label: 'How to Calculate GWAM' },
  { id: 'formula', label: 'GWAM Formula Explained' },
  { id: 'example', label: 'Gross Words Per Minute Calculation Example' },
  { id: 'measure-time', label: 'How to Measure Typing Time' },
  { id: 'sec-to-min', label: 'Converting Seconds to Minutes' },
  { id: 'one-minute', label: 'How Many Words Can You Type in One Minute?' },
  { id: 'gwam-vs-wpm', label: 'GWAM vs WPM' },
  { id: 'gross-vs-net', label: 'Gross WPM vs Net WPM' },
  { id: 'accuracy', label: 'How Typing Accuracy Is Calculated' },
  { id: 'standard5', label: 'Actual Words vs Five-Character Standard Words' },
  { id: 'errors', label: 'How Typing Errors Affect Net WPM' },
  { id: 'how-to-use', label: 'How to Use the GWAM Calculator' },
  { id: 'why-speed', label: 'Why Typing Speed Matters' },
  { id: 'students', label: 'Typing Speed for Students' },
  { id: 'office', label: 'Typing Speed for Office Workers' },
  { id: 'data-entry', label: 'Typing Speed for Data Entry' },
  { id: 'transcription', label: 'Typing Speed for Transcription' },
  { id: 'improve-speed', label: 'How to Improve Typing Speed' },
  { id: 'improve-acc', label: 'How to Improve Typing Accuracy' },
  { id: 'technique', label: 'Importance of Proper Keyboard Technique' },
  { id: 'mistakes', label: 'Common Typing Speed Calculation Mistakes' },
  { id: 'limits', label: 'Limitations of Manual Typing Speed Calculators' },
  { id: 'gwam-faq', label: 'Frequently Asked Questions' },
];

export const GWAM_FAQS: readonly FAQItem[] = [
  {
    question: 'What does GWAM mean?',
    answer:
      'GWAM stands for Gross Words Per Minute—words typed per minute before adjusting for errors.',
  },
  {
    question: 'How do I calculate GWAM?',
    answer:
      'Divide total words typed by typing time in minutes: GWAM = W ÷ T. Convert seconds or hours to minutes first.',
  },
  {
    question: 'What is gross words per minute?',
    answer:
      'It is typing speed counting all words produced, without subtracting mistakes.',
  },
  {
    question: 'What is the GWAM formula?',
    answer:
      'GWAM = total words ÷ minutes. Example: 200 words in 1.5 minutes → 133.33 GWAM.',
  },
  {
    question: 'What is the difference between GWAM and WPM?',
    answer:
      'WPM often means words per minute in general. GWAM specifically emphasizes the gross (pre-error) rate. Net WPM subtracts errors.',
  },
  {
    question: 'What is the difference between gross WPM and net WPM?',
    answer:
      'Gross ignores errors. This tool’s optional Net WPM uses (words − uncorrected word errors) ÷ minutes—a simplified word-error model, not character-level scoring.',
  },
  {
    question: 'How do I calculate GWAM from seconds?',
    answer:
      'Convert seconds to minutes (÷ 60), then divide words by that value. 90 seconds = 1.5 minutes.',
  },
  {
    question: 'What is my GWAM if I type 40 words in 30 seconds?',
    answer: '30 seconds = 0.5 minutes → 40 ÷ 0.5 = 80 GWAM.',
  },
  {
    question: 'What is my GWAM if I type 100 words in 2 minutes?',
    answer: '100 ÷ 2 = 50 GWAM.',
  },
  {
    question: 'Can GWAM be negative?',
    answer:
      'No. Words and time must be nonnegative; time must be greater than zero.',
  },
  {
    question: 'Can GWAM be zero?',
    answer:
      'Yes—if you typed zero words over a valid positive duration, GWAM is 0.',
  },
  {
    question: 'How do typing errors affect GWAM?',
    answer:
      'They do not change GWAM. Errors affect Net WPM and word-level accuracy when that optional section is enabled.',
  },
  {
    question: 'What is typing accuracy?',
    answer:
      'In the word-error model: accuracy = (words − errors) ÷ words × 100. With zero words, accuracy is N/A.',
  },
  {
    question: 'How do I calculate Net WPM?',
    answer:
      'Net WPM = (words − uncorrected word errors) ÷ minutes, when errors ≤ words.',
  },
  {
    question: 'Why are five characters sometimes counted as one word?',
    answer:
      'Many timed typing tests define a standard word as five characters (including spaces) for consistent scoring across texts.',
  },
  {
    question: 'What is a good typing speed?',
    answer:
      'It depends on the task. Office work often aims for comfortable accuracy first; specialized roles may need higher speeds. This tool does not invent population averages.',
  },
  {
    question: 'How can I improve my typing speed?',
    answer:
      'Practice daily with proper posture and finger placement, focus on accuracy, then gradually raise pace.',
  },
  {
    question: 'How can I improve typing accuracy?',
    answer:
      'Slow down enough to reduce errors, review mistake patterns, and avoid looking at the keyboard when possible.',
  },
  {
    question: 'How many words can I type in five minutes?',
    answer:
      'Roughly GWAM × 5. At 60 GWAM that is about 300 words (before error adjustment).',
  },
  {
    question: 'How long does it take to type 1,000 words?',
    answer:
      'Minutes ≈ words ÷ GWAM. At 50 GWAM, about 20 minutes.',
  },
  {
    question: 'Is typing faster always better?',
    answer:
      'No. High speed with many errors can reduce usable output. Balance speed and accuracy.',
  },
  {
    question: 'Does the typing speed calculator include mistakes?',
    answer:
      'GWAM does not. Enable the optional accuracy section to estimate Net WPM with word-level errors.',
  },
  {
    question: 'How accurate is the GWAM calculator?',
    answer:
      'It is exact for the formula you enter (words ÷ minutes). Results depend on how accurately you counted words and timed the session.',
  },
  {
    question: 'Can I calculate typing speed in words per second?',
    answer:
      'Yes—the results panel shows words per second as words ÷ seconds (or GWAM ÷ 60).',
  },
  {
    question:
      'What is the difference between actual word count and standardized word count?',
    answer:
      'Actual count uses real words. Standardized mode uses characters ÷ 5. Do not mix the two without labeling which method you used.',
  },
];

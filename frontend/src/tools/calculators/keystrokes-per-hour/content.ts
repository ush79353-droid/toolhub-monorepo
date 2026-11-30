import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const KPH_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Keystrokes per Hour Calculator?' },
  { id: 'kph-mean', label: 'What Does KPH Mean?' },
  { id: 'kpm', label: 'What Is Keystrokes per Minute?' },
  { id: 'wpm', label: 'What Is Words per Minute?' },
  { id: 'formula-kph', label: 'Keystrokes per Hour Formula' },
  { id: 'wpm-kpm', label: 'WPM to KPM Conversion Formula' },
  { id: 'kpm-kph', label: 'KPM to KPH Conversion Formula' },
  { id: 'wpm-kph', label: 'How to Convert WPM to KPH' },
  { id: 'kph-wpm', label: 'How to Convert KPH to WPM' },
  { id: 'how-calc', label: 'How to Calculate Keystrokes per Hour' },
  { id: 'five', label: 'Five Keystrokes per Word Explained' },
  { id: 'compare-units', label: 'WPM vs KPM vs KPH' },
  { id: 'counting', label: 'How Keystrokes Are Counted' },
  { id: 'data-entry', label: 'Typing Speed and Data Entry Jobs' },
  { id: 'assessments', label: 'Keystrokes per Hour in Data Entry Assessments' },
  { id: 'improve-speed', label: 'How to Improve Typing Speed' },
  { id: 'improve-acc', label: 'How to Improve Typing Accuracy' },
  { id: 'accuracy-kph', label: 'Does Typing Accuracy Affect KPH?' },
  { id: 'measure', label: 'How to Measure Typing Speed' },
  { id: 'gross-net', label: 'Difference Between Gross and Net Typing Speed' },
  { id: 'mistakes', label: 'Common Typing Speed Conversion Mistakes' },
  { id: 'how-to-use', label: 'How to Use the Keystrokes per Hour Calculator' },
  { id: 'chart', label: 'Keystrokes per Hour Conversion Chart' },
  { id: 'practice', label: 'Typing Speed Practice and Improvement' },
  { id: 'limits', label: 'Limitations of Standardized Typing Speed Conversions' },
  { id: 'kph-faq', label: 'Frequently Asked Questions' },
];

export const KPH_FAQS: readonly FAQItem[] = [
  {
    question: 'What is keystrokes per hour?',
    answer:
      'KPH is the number of standardized keystrokes produced in one hour. With the common 5-keystroke word, KPH = WPM × 300.',
  },
  {
    question: 'How do I calculate keystrokes per hour?',
    answer:
      'Convert to keystrokes per minute first (WPM × keystrokes-per-word), then multiply by 60. Or use KPH = WPM × C × 60.',
  },
  {
    question: 'How do I convert WPM to KPH?',
    answer:
      'KPH = WPM × C × 60. With C = 5, KPH = WPM × 300. Example: 18 WPM → 5,400 KPH.',
  },
  {
    question: 'How do I convert KPH to WPM?',
    answer: 'WPM = KPH ÷ (60 × C). With C = 5, WPM = KPH ÷ 300.',
  },
  {
    question: 'How do I convert KPM to KPH?',
    answer: 'KPH = KPM × 60.',
  },
  {
    question: 'How do I convert KPH to KPM?',
    answer: 'KPM = KPH ÷ 60.',
  },
  {
    question: 'How many keystrokes are in one standard word?',
    answer:
      'Many typing conventions use five keystrokes (or characters) per standardized word. You can change the factor in this calculator.',
  },
  {
    question: 'Why are five keystrokes used per word?',
    answer:
      'It is a long-standing standardization so different texts can be compared fairly—not a claim about every English word’s length.',
  },
  {
    question: 'How many keystrokes per hour is 40 WPM?',
    answer: 'With the default factor of 5: 40 × 300 = 12,000 KPH.',
  },
  {
    question: 'How many keystrokes per hour is 50 WPM?',
    answer: '50 × 300 = 15,000 KPH (factor 5).',
  },
  {
    question: 'How many keystrokes per hour is 60 WPM?',
    answer: '60 × 300 = 18,000 KPH (factor 5).',
  },
  {
    question: 'What does 8,000 KPH mean?',
    answer:
      'About 8,000 standardized keystrokes each hour—roughly 26.67 WPM when C = 5.',
  },
  {
    question: 'How fast is 8,000 keystrokes per hour?',
    answer:
      'About 133.33 KPM or 26.67 WPM under the five-keystroke convention.',
  },
  {
    question: 'How many WPM is 9,000 KPH?',
    answer: '9,000 ÷ 300 = 30 WPM (factor 5).',
  },
  {
    question: 'How many WPM is 12,000 KPH?',
    answer: '12,000 ÷ 300 = 40 WPM (factor 5).',
  },
  {
    question: 'How many WPM is 15,000 KPH?',
    answer: '15,000 ÷ 300 = 50 WPM (factor 5).',
  },
  {
    question: 'Can keystrokes per hour be negative?',
    answer: 'No. Speeds must be nonnegative in this calculator.',
  },
  {
    question: 'Can typing speed be zero?',
    answer: 'Yes—0 WPM maps to 0 KPM and 0 KPH.',
  },
  {
    question: 'Does typing accuracy affect KPH?',
    answer:
      'This converter measures rate only. Accuracy and net scoring are separate concepts (see also the GWAM calculator).',
  },
  {
    question: 'How can I improve keystrokes per hour?',
    answer:
      'Improve accurate WPM through technique practice; KPH rises with WPM when the conversion factor is fixed.',
  },
  {
    question: 'What is the difference between KPH and KPM?',
    answer: 'KPH is per hour; KPM is per minute. KPH = KPM × 60.',
  },
  {
    question: 'What is the difference between WPM and KPH?',
    answer:
      'WPM counts standardized words per minute; KPH counts keystrokes per hour via the chosen keystrokes-per-word factor.',
  },
  {
    question: 'Is KPH used in data entry tests?',
    answer:
      'Some assessments report keystroke rates. Always follow that test’s counting rules—they may differ from this converter.',
  },
  {
    question: 'How do I measure my typing speed?',
    answer:
      'Use a timed passage or practice tool, record WPM or keystrokes, then convert here if needed.',
  },
  {
    question: 'What is a good KPH score for data entry?',
    answer:
      'Requirements vary by employer and test method. This tool does not invent population averages or hiring cutoffs.',
  },
];

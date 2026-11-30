import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SAT_SCORE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is the Digital SAT?' },
  { id: 'structure', label: 'How Is the Digital SAT Structured?' },
  { id: 'range', label: 'What Is the SAT Score Range?' },
  { id: 'adaptive', label: 'How Does Adaptive Scoring Work?' },
  { id: 'modules', label: 'Module 1 vs Module 2' },
  { id: 'rw-score', label: 'Reading and Writing Scoring' },
  { id: 'math-score', label: 'How Is SAT Math Scored?' },
  { id: 'total', label: 'How Is the Total SAT Score Calculated?' },
  { id: 'from-correct', label: 'Score from Correct Answers?' },
  { id: 'raw-vs-scaled', label: 'Raw vs Scaled Scores' },
  { id: 'difficulty', label: 'Question Difficulty' },
  { id: 'irt', label: 'What Is Item Response Theory?' },
  { id: 'good-score', label: 'What Is a Good SAT Score?' },
  { id: 'perfect', label: 'What Is a Perfect SAT Score?' },
  { id: 'average', label: 'What Is the Average SAT Score?' },
  { id: 'percentiles', label: 'How Do SAT Percentiles Work?' },
  { id: 's1200', label: 'What Does a 1200 Mean?' },
  { id: 's1300', label: 'What Does a 1300 Mean?' },
  { id: 's1400', label: 'What Does a 1400 Mean?' },
  { id: 's1500', label: 'What Does a 1500 Mean?' },
  { id: 's1600', label: 'Is a 1600 Possible?' },
  { id: 'how-to-use', label: 'How to Use This Calculator' },
  { id: 'improve-rw', label: 'Improve Reading and Writing' },
  { id: 'improve-math', label: 'Improve SAT Math' },
  { id: 'prepare', label: 'How to Prepare for the Digital SAT' },
  { id: 'limits', label: 'Estimation Limitations' },
  { id: 'reports', label: 'Official Score Reports' },
  { id: 'sat-faq', label: 'Frequently Asked Questions' },
];

export const SAT_SCORE_FAQS: readonly FAQItem[] = [
  {
    question: 'How is the Digital SAT scored?',
    answer:
      'College Board uses multistage adaptive testing and item calibration. Section scores (200–800) sum to a total (400–1600). Official details: satsuite.collegeboard.org/scores.',
  },
  {
    question: 'What is the Digital SAT score range?',
    answer:
      'Each section is 200–800; the total is 400–1600. Section scores use 10-point increments.',
  },
  {
    question: 'What is the highest possible SAT score?',
    answer: '1600 (800 Reading and Writing + 800 Math).',
  },
  {
    question: 'What is the lowest possible SAT score?',
    answer: '400 (200 + 200).',
  },
  {
    question: 'How many questions are on the Digital SAT?',
    answer:
      '98 scored questions in the standard structure: 54 Reading and Writing + 44 Math (plus any unscored/pretest items College Board includes operationally).',
  },
  {
    question: 'How many questions are in each Reading and Writing module?',
    answer: '27 questions per module (two modules).',
  },
  {
    question: 'How many questions are in each Math module?',
    answer: '22 questions per module (two modules).',
  },
  {
    question: 'How are SAT section scores calculated?',
    answer:
      'Scaled section scores reflect adaptive routing, question difficulty, and response patterns—not a simple percent correct. Only College Board’s scoring produces official section scores.',
  },
  {
    question: 'Can I calculate my SAT score from the number of correct answers?',
    answer:
      'Not exactly. This tool reports raw correct counts and accuracies. It does not invent a Digital SAT conversion chart or claim an official scaled score from raw counts alone.',
  },
  {
    question:
      'Why can two students with the same raw score receive different SAT scores?',
    answer:
      'Because items differ in difficulty and Module 2 routes adapt. Item Response Theory and form calibration mean identical correct counts can map to different scaled scores.',
  },
  {
    question: 'What is adaptive testing?',
    answer:
      'Performance on Module 1 influences which Module 2 set you receive (higher or lower difficulty), which affects how responses contribute to the scaled score.',
  },
  {
    question: 'Does Module 2 difficulty affect my SAT score?',
    answer:
      'Yes in the official system. Harder routes generally allow higher score ceilings for strong performances. This calculator records route notes but does not invent route-specific scaled estimates.',
  },
  {
    question: 'Is the Digital SAT harder than the paper SAT?',
    answer:
      'It is a different delivery and adaptive design. Difficulty is form- and student-specific; compare using official practice materials rather than anecdotes.',
  },
  {
    question: 'What is a good SAT score?',
    answer:
      'It depends on your college list and goals. Check each school’s published middle-50% ranges on official admissions pages—do not treat a single number as universally “good.”',
  },
  {
    question: 'Is 1200 a good SAT score?',
    answer:
      '1200 is a solid total for many campuses, but competitiveness varies. Compare to each college’s published ranges for your application year.',
  },
  {
    question: 'Is 1300 a good SAT score?',
    answer:
      '1300 is above many national midpoints historically, yet still below some selective schools’ middle ranges. Always verify current school data.',
  },
  {
    question: 'Is 1400 a good SAT score?',
    answer:
      '1400 is strong for a wide set of selective colleges, but top-tier targets may look higher. Use official CDS or admissions stats.',
  },
  {
    question: 'Is 1500 a good SAT score?',
    answer:
      '1500 is typically very competitive. Still, holistic review means grades, rigor, and other factors matter.',
  },
  {
    question: 'How difficult is it to get 1600?',
    answer:
      'A perfect 1600 requires top performances on both sections under adaptive scoring. It is rare relative to the testing population.',
  },
  {
    question: 'How accurate are SAT score calculators?',
    answer:
      'Official totals from entered section scores are exact arithmetic. Raw-to-scaled “estimates” without a verified College Board table are speculative—this tool withholds them.',
  },
  {
    question: 'Does the SAT penalize wrong answers?',
    answer:
      'No. Unanswered and incorrect items are treated without a wrong-answer penalty in the modern SAT design; guessing when unsure is generally better than leaving blanks on scored items.',
  },
  {
    question: 'How can I improve my SAT Math score?',
    answer:
      'Practice official Digital SAT Math, review algebra/geometry gaps, time Module 1 carefully, and analyze missed items by skill rather than only by count.',
  },
  {
    question: 'How can I improve my Reading and Writing score?',
    answer:
      'Build evidence-based reading habits, practice craft/structure questions, and review grammar conventions with official-style passages.',
  },
  {
    question: 'How do I find my official SAT score?',
    answer:
      'Sign in to your College Board account and open your score report after scores are released.',
  },
  {
    question:
      'Can I use SAT practice test scores to predict my actual score?',
    answer:
      'Official Bluebook practice scores are the best predictors when they use College Board’s scoring. Third-party raw counts alone are weaker predictors—treat them as practice feedback, not guarantees.',
  },
];

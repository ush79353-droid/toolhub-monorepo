import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GMAT_SCORE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a GMAT Score Calculator?' },
  { id: 'current-exam', label: 'Understanding the Current GMAT Exam' },
  { id: 'focus', label: 'What Is the GMAT Focus Edition?' },
  { id: 'range', label: 'Current GMAT Score Range' },
  { id: 'how-scores', label: 'How GMAT Scores Work' },
  { id: 'quant', label: 'Quantitative Reasoning Score Explained' },
  { id: 'verbal', label: 'Verbal Reasoning Score Explained' },
  { id: 'di', label: 'Data Insights Score Explained' },
  { id: 'total-calc', label: 'How the GMAT Total Score Is Calculated' },
  { id: 'proprietary', label: 'Why Official Scoring Cannot Be Reproduced' },
  { id: 'how-to-use', label: 'How to Use the GMAT Score Calculator' },
  { id: 'interpret', label: 'How to Interpret Estimated Scores' },
  { id: 'good-score', label: 'What Is a Good GMAT Score?' },
  { id: 'percentiles', label: 'Understanding GMAT Percentiles' },
  { id: 'percentile-change', label: 'How GMAT Percentiles Change' },
  { id: 'old-scale', label: 'GMAT 205–805 vs Previous 200–800 Scale' },
  { id: 'conversion', label: 'Why Direct Score Conversion Is Misleading' },
  { id: 'target', label: 'How to Set a GMAT Target Score' },
  { id: 'improve-q', label: 'How to Improve Quantitative Reasoning' },
  { id: 'improve-v', label: 'How to Improve Verbal Reasoning' },
  { id: 'improve-di', label: 'How to Improve Data Insights' },
  { id: 'prepare', label: 'How to Prepare for the GMAT' },
  { id: 'practice', label: 'How to Interpret Practice-Test Results' },
  { id: 'official-vs', label: 'Official vs Unofficial GMAT Scores' },
  { id: 'mba', label: 'GMAT Scores for Business School Applications' },
  { id: 'validity', label: 'GMAT Score Validity' },
  { id: 'limits', label: 'Limitations of GMAT Score Estimators' },
  { id: 'myths', label: 'Common GMAT Scoring Misconceptions' },
  { id: 'examples', label: 'Worked Estimation Examples' },
  { id: 'gmat-faq', label: 'Frequently Asked Questions' },
];

export const GMAT_SCORE_FAQS: readonly FAQItem[] = [
  {
    question: 'How is the GMAT score calculated?',
    answer:
      'GMAC uses a proprietary adaptive scoring algorithm. This calculator offers an unofficial linear planning estimate from Q+V+DI section scores and never claims to reproduce the official total.',
  },
  {
    question: 'What is the current GMAT score range?',
    answer:
      'Section scores run from 60 to 90. The total score runs from 205 to 805 in 10-point increments and always ends in 5.',
  },
  {
    question: 'What is the highest possible GMAT score?',
    answer:
      '805 is the maximum total on the current GMAT Exam scale.',
  },
  {
    question: 'What is the lowest possible GMAT score?',
    answer:
      '205 is the minimum total on the current scale.',
  },
  {
    question: 'What is a good GMAT score?',
    answer:
      'It depends on your target programs’ recent class profiles. Mid-600s can be competitive for some schools; 700+ (current scale) is stronger for highly selective programs. Always check school data.',
  },
  {
    question: 'Is 605 a good GMAT score?',
    answer:
      '605 is near the middle of the current scale. Competitiveness depends on your schools, work experience, and the rest of your application—not the number alone.',
  },
  {
    question: 'Is 655 a good GMAT score?',
    answer:
      '655 is generally a solid score on the current scale for many MBA programs, but “good” still means “good for your target schools.”',
  },
  {
    question: 'Is 705 a good GMAT score?',
    answer:
      '705 is a strong current-scale total for most applicants. Confirm percentiles and school medians for the year you apply.',
  },
  {
    question: 'Is 755 a good GMAT score?',
    answer:
      '755 sits near the top of the distribution and is highly competitive for almost all programs.',
  },
  {
    question: 'What are GMAT percentiles?',
    answer:
      'Percentiles estimate the share of recent test takers who scored lower than a given total. GMAC publishes them and updates them periodically.',
  },
  {
    question: 'How is the Quantitative Reasoning score calculated?',
    answer:
      'GMAC scores Quant on a 60–90 scale using its proprietary method. This tool accepts the reported section score; it does not reverse-engineer item-level scoring.',
  },
  {
    question: 'How is the Verbal Reasoning score calculated?',
    answer:
      'Verbal is also reported on 60–90 via GMAC’s algorithm. Enter the score from your practice or official report.',
  },
  {
    question: 'How is the Data Insights score calculated?',
    answer:
      'Data Insights replaces Integrated Reasoning on the current exam and is scored 60–90. Enter the reported section score here.',
  },
  {
    question: 'Are all three GMAT sections equally weighted?',
    answer:
      'GMAC states that Quantitative Reasoning, Verbal Reasoning, and Data Insights contribute equally to the total score on the current exam.',
  },
  {
    question:
      'Is the GMAT Focus Edition different from the current GMAT Exam?',
    answer:
      '“GMAT Focus Edition” was the branding used when the current structure launched. Today it is generally referred to as the GMAT Exam; the 205–805 scale and three-section structure remain.',
  },
  {
    question:
      'What is the difference between GMAT 805 and the old GMAT 800 scale?',
    answer:
      'The previous exam used roughly 200–800. The current exam uses 205–805. The numbers are not interchangeable; use GMAC concordance tables for rough comparisons.',
  },
  {
    question: 'Can I calculate my exact GMAT score from section scores?',
    answer:
      'No. Without GMAC’s proprietary algorithm you cannot compute an exact official total. This tool labels estimates as unofficial.',
  },
  {
    question: 'How accurate are online GMAT score calculators?',
    answer:
      'They vary. Linear models are useful for planning but can differ from official totals. Treat them as approximations only.',
  },
  {
    question:
      'Can one strong section compensate for another weaker section?',
    answer:
      'Because sections contribute equally to the total, stronger sections help the overall score, but schools may still review section balance.',
  },
  {
    question: 'How can I improve my GMAT score?',
    answer:
      'Diagnose weak question types, practice under timed conditions, review errors carefully, and build a study schedule that covers Quant, Verbal, and Data Insights.',
  },
  {
    question: 'How many weeks should I study for the GMAT?',
    answer:
      'Common plans run 8–16 weeks depending on starting point and weekly hours. The study planner here estimates available hours—not guaranteed score gains.',
  },
  {
    question: 'Does GMAT score percentile change over time?',
    answer:
      'Yes. GMAC updates percentile tables (often annually). The same total can map to a different percentile in a later table.',
  },
  {
    question: 'What is a competitive GMAT score for MBA applications?',
    answer:
      'Look at each program’s latest class average or median. Competitive usually means near or above that school’s typical range for your pool.',
  },
  {
    question: 'How long are GMAT scores valid?',
    answer:
      'GMAC generally reports scores as valid for five years from the test date. Confirm current policy on mba.com when you apply.',
  },
  {
    question:
      'Can I use practice-test scores to estimate my actual GMAT result?',
    answer:
      'Practice totals are useful progress signals but are not official. Use them for planning; expect some day-of variance.',
  },
];

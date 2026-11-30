import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ACCEPTANCE_RATE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is an Acceptance Rate?' },
  { id: 'meaning', label: 'What Does Acceptance Rate Mean?' },
  { id: 'explained', label: 'Acceptance Rate Calculator Explained' },
  { id: 'how-calc', label: 'How to Calculate Acceptance Rate' },
  { id: 'formula', label: 'Acceptance Rate Formula' },
  { id: 'accepted', label: 'How to Calculate Accepted Applicants' },
  { id: 'total', label: 'How to Calculate Total Applicants' },
  { id: 'rejection', label: 'How to Calculate Rejection Rate' },
  { id: 'vs-rej', label: 'Acceptance Rate vs Rejection Rate' },
  { id: 'vs-prob', label: 'Acceptance Rate vs Admission Probability' },
  { id: 'selective', label: 'What Makes a University Selective?' },
  { id: 'why-change', label: 'Why Acceptance Rates Change' },
  { id: 'examples', label: 'Acceptance Rate Calculation Examples' },
  { id: 'compare', label: 'Comparing Acceptance Rates Between Universities' },
  { id: 'historical', label: 'How to Analyze Historical Acceptance Rates' },
  { id: 'volume', label: 'Acceptance Rates and Application Volume' },
  { id: 'limits', label: 'Limitations of Acceptance Rate Statistics' },
  { id: 'mistakes', label: 'Common Acceptance Rate Calculation Mistakes' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'ar-faq', label: 'Frequently Asked Questions' },
];

export const ACCEPTANCE_RATE_FAQS: readonly FAQItem[] = [
  {
    question: 'What is an acceptance rate?',
    answer:
      'The percentage of applicants in a defined group who received an offer: (accepted ÷ total applicants) × 100.',
  },
  {
    question: 'How do I calculate acceptance rate?',
    answer:
      'Divide accepted applicants by total applicants and multiply by 100. Example: 1,500 / 10,000 × 100 = 15%.',
  },
  {
    question: 'What is the acceptance rate formula?',
    answer: 'Acceptance Rate = (Accepted Applicants / Total Applicants) × 100.',
  },
  {
    question: 'How do I calculate accepted applicants?',
    answer:
      'Accepted ≈ (Acceptance Rate / 100) × Total Applicants. Round to a whole number when estimating seats.',
  },
  {
    question: 'How do I calculate total applicants?',
    answer:
      'Total ≈ (Accepted × 100) / Acceptance Rate, when the rate is greater than zero.',
  },
  {
    question: 'What is a 10% acceptance rate?',
    answer:
      'About 10 of every 100 applicants were accepted overall. It is not your personal chance of admission.',
  },
  {
    question: 'Is a 20% acceptance rate low?',
    answer:
      'It is relatively selective in many contexts, but “low” depends on the program and peer set—not a universal label.',
  },
  {
    question: 'Can an acceptance rate be negative?',
    answer: 'No. Counts and rates in this calculator must be nonnegative.',
  },
  {
    question: 'Can an acceptance rate exceed 100%?',
    answer:
      'Not for a valid applicant group where accepted ≤ total. Rates above 100% are rejected as invalid.',
  },
  {
    question: 'What is the difference between acceptance and rejection rates?',
    answer:
      'Rejection rate = 100% − acceptance rate (when both describe the same closed applicant set).',
  },
  {
    question: 'How do I calculate the rejection rate?',
    answer:
      'Either (Rejected / Total) × 100 or 100 − acceptance rate when rejected = total − accepted.',
  },
  {
    question: 'Why do university acceptance rates change?',
    answer:
      'Application volume, class size, policy, and yield management can move rates year to year.',
  },
  {
    question: 'Does a low acceptance rate mean a university is better?',
    answer:
      'No. Selectivity is not the same as academic quality, fit, or outcomes.',
  },
  {
    question: 'Does acceptance rate equal my chance of admission?',
    answer:
      'No. Your odds depend on your profile relative to that year’s applicant pool and criteria.',
  },
  {
    question: 'How do I compare university acceptance rates?',
    answer:
      'Use the same definitions of applicants and admits, and prefer multi-year context over a single snapshot.',
  },
  {
    question: 'How do I calculate percentage-point changes?',
    answer:
      'New rate − old rate. Example: 15% − 20% = −5 percentage points.',
  },
  {
    question: 'How do I calculate an acceptance-to-rejection ratio?',
    answer:
      'Simplify accepted : rejected with the GCD. Example: 2,000 : 8,000 → 1:4.',
  },
  {
    question: 'How do I calculate a target acceptance rate?',
    answer:
      'Target accepted ≈ total × (target rate / 100), then round for whole applicants.',
  },
  {
    question: 'What if no applicants are accepted?',
    answer: 'Acceptance rate is 0% and rejection rate is 100% when total > 0.',
  },
  {
    question: 'What if every applicant is accepted?',
    answer: 'Acceptance rate is 100% and rejection rate is 0%.',
  },
];

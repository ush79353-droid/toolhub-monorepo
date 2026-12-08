import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GPA_PAKISTAN_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'pk-gpa-tool', label: 'GPA Calculator Pakistan' },
  { id: 'pk-gpa-formula', label: 'GPA calculation formula' },
  { id: 'pk-gpa-how', label: 'How to calculate your GPA' },
  { id: 'pk-gpa-chart', label: 'GPA scale chart and grade points' },
  { id: 'pk-gpa-four', label: 'Four-point GPA scale' },
  { id: 'pk-gpa-five', label: 'Five-point GPA scale' },
  { id: 'pk-gpa-percent', label: 'Convert GPA to percentage' },
  { id: 'pk-gpa-faq', label: 'FAQs' },
];

export const GPA_PAKISTAN_FAQS: readonly FAQItem[] = [
  {
    question: 'What does GPA stand for?',
    answer:
      'GPA means Grade Point Average — a credit-weighted average of course grade points for a semester or overall programme.',
  },
  {
    question: 'How can I calculate CGPA from GPA?',
    answer:
      'Combine previous CGPA×completed credits with the new semester GPA×semester credits, then divide by total credits. Do not average semester GPAs alone.',
  },
  {
    question: 'What does 86% mean in GPA?',
    answer:
      'It depends on your university’s percentage→grade map. Proportional estimates (GPA÷max×100) are not official HEC conversions — use your prospectus.',
  },
  {
    question: 'How is CGPA different from GPA?',
    answer:
      'Semester GPA covers one term. CGPA is the credit-weighted average across all completed semesters.',
  },
  {
    question: 'Is a 3.5 GPA good in Pakistan?',
    answer:
      'Often considered strong on a 4.0 scale, but meaning varies by university, faculty, and grading curve. Confirm local norms.',
  },
  {
    question: 'What is a good GPA in Pakistani universities?',
    answer:
      'Targets differ by institution and career goals (scholarships, postgraduate entry). Focus on your university’s published standards.',
  },
  {
    question: 'How do credit hours affect GPA?',
    answer:
      'Each course contributes grade points × credit hours. Higher-credit courses move GPA more than equal grades in low-credit courses.',
  },
  {
    question: 'Can I calculate GPA using a five-point scale?',
    answer:
      'Yes—select the five-point option. Letter→point values are illustrative; edit the university-specific scale if your school differs.',
  },
  {
    question: 'How can I convert GPA into percentage?',
    answer:
      'A simple proportional estimate is (GPA ÷ maximum GPA) × 100. Official university or HEC-style conversions may differ — always prefer institutional rules.',
  },
  {
    question: 'Does every Pakistani university use the same GPA scale?',
    answer:
      'No. 4.0 and 5.0 systems and letter boundaries vary. Always match the calculator scale to your university’s grading policy.',
  },
];

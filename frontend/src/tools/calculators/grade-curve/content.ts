import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GRADE_CURVE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'gc-what', label: 'What is a grade curve?' },
  { id: 'gc-how', label: 'How do I curve grades?' },
  { id: 'gc-bell', label: 'How to use the Bell Curve grade calculator' },
  {
    id: 'gc-pros',
    label: 'How do curved grades work? Pros and cons',
  },
  { id: 'gc-faq', label: 'FAQs' },
];

export const GRADE_CURVE_FAQS: readonly FAQItem[] = [
  {
    question: 'What does graded on a curve mean?',
    answer:
      'Scores are adjusted with a published mathematical rule—relative to classmates, a target mean, or a transform such as square root—rather than raw marks alone.',
  },
  {
    question: 'How do I apply a curve to grades?',
    answer:
      'Enter student scores, choose linear, ratios, bell, or square root, pick a rescale option (highest / fixed points / target mean), set the exam maximum, then review curved results.',
  },
  {
    question:
      'How do I apply linear rescaling for grades 80, 70, 90, 55, 60, and 85?',
    answer:
      'Find old min/max (55 and 90). Map to a new range such as 0–100: New = NewMin + (Old−OldMin)/(OldMax−OldMin)×(NewMax−NewMin). Example: 55→0, 90→100, with mid scores in between.',
  },
  {
    question: 'What is the difference between a bell curve and linear scaling?',
    answer:
      'Linear remaps the observed min–max span. A bell curve uses z-scores from the class mean and SD, then places students on a target mean and target SD—distribution-shaped, not a simple stretch.',
  },
  {
    question: 'Does curving grades improve everyone\'s grade?',
    answer:
      'Not necessarily. Fixed bonuses raise all scores; linear/ratio/bell methods can raise or lower individuals depending on position and parameters.',
  },
  {
    question: 'How does the square root grading method work?',
    answer:
      'New = Max × √(Old/Max). Example: 64/100 → 80. Lower scores gain more than high scores under this transform.',
  },
  {
    question: 'How do I calculate the average grade of a class?',
    answer:
      'Mean = (sum of grades) ÷ (number of students). The results panel shows original and curved means.',
  },
  {
    question: 'What is a good class average?',
    answer:
      'It depends on the exam design and policy. Many instructors aim near mid-scale means, but “good” is institutional—not universal.',
  },
  {
    question: 'Can curved grades exceed 100?',
    answer:
      'Yes, if the formula produces values above your configured maximum. This tool reports the exceedance instead of silently clamping.',
  },
  {
    question: 'Is grading on a curve fair?',
    answer:
      'Fairness depends on transparency and syllabus policy. Curves can offset hard exams but may also foster competition or obscure mastery—publish the method in advance.',
  },
];

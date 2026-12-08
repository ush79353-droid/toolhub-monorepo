import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HS_GPA_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'hs-gpa-what', label: 'What is high school GPA?' },
  { id: 'hs-gpa-scale', label: 'High school GPA scale' },
  { id: 'hs-gpa-weighted', label: 'Weighted vs. unweighted GPA' },
  { id: 'hs-gpa-how', label: 'How to calculate high school GPA' },
  { id: 'hs-gpa-credits', label: 'Calculating high school GPA with credits' },
  { id: 'hs-gpa-good', label: 'What is a good GPA in high school?' },
  { id: 'hs-gpa-faq', label: 'FAQs' },
];

export const HS_GPA_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a good GPA in high school?',
    answer:
      'Benchmarks vary by school and goals. Many view ~3.0+ as solid on a 4.0 unweighted scale, while selective colleges often expect higher. Check local transcript norms.',
  },
  {
    question: 'What is a 4.0 GPA?',
    answer:
      'On a conventional unweighted 4.0 scale, 4.0 usually means all A-level grades (A/A+ mapped to 4.0). Weighted scales can exceed 4.0.',
  },
  {
    question: 'How do I calculate my high school GPA?',
    answer:
      'Convert each grade to points, multiply by credits, sum those quality points, then divide by total credits: GPA = Σ(GP×CH) / Σ(CH).',
  },
  {
    question: 'What is the difference between weighted and unweighted GPA?',
    answer:
      'Unweighted uses the base letter/percent map only. Weighted adds school-defined bonuses for Honors, AP, IB, or other advanced courses.',
  },
  {
    question: 'Can my GPA be higher than 4.0?',
    answer:
      'Yes on many weighted scales—AP/Honors bonuses can push averages above 4.0. Unweighted GPA typically caps at the scale maximum (often 4.0).',
  },
  {
    question: 'Is a 3.5 GPA good in high school?',
    answer:
      'Often considered strong on an unweighted 4.0 scale, but meaning depends on course rigor, school profile, and college targets.',
  },
  {
    question: 'Do honors and AP classes increase GPA?',
    answer:
      'Only when your school’s weighted policy adds points. This calculator’s default bonuses (+0.5 Honors, +1.0 AP/IB) are illustrative—edit them to match your school.',
  },
  {
    question: 'How are GPA points calculated?',
    answer:
      'Letters map to points (for example A=4.0, B=3.0). Percentages convert through an illustrative band map, then the same credit-weighted formula applies.',
  },
  {
    question: 'Does GPA include credit hours?',
    answer:
      'Yes for credit-weighted GPA. Higher-credit courses move the average more. Always multiply grade points by credits before summing.',
  },
  {
    question: 'How can I improve my high school GPA?',
    answer:
      'Focus on stronger grades in higher-credit courses, retake policies if allowed, and balanced rigor. Weighting helps only if your school counts advanced courses.',
  },
  {
    question: 'What is a cumulative high school GPA?',
    answer:
      'It combines completed terms with credit weighting across semesters or years—not a plain average of term GPAs.',
  },
  {
    question: 'Is weighted GPA better than unweighted GPA?',
    answer:
      'Neither is universally better. Unweighted shows raw marks; weighted reflects course difficulty under a school’s policy. Colleges may recalculate either way.',
  },
];

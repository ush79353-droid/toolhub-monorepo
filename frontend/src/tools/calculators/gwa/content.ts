import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GWA_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'gwa-what', label: 'What is GWA?' },
  { id: 'gwa-how', label: 'How to compute GWA in college' },
  {
    id: 'gwa-example',
    label: 'Example of how to compute general weighted average',
  },
  { id: 'gwa-tables', label: 'Grade-point equivalency tables' },
  { id: 'gwa-use', label: 'How to use this GWA calculator' },
  { id: 'gwa-faq', label: 'FAQs' },
];

export const GWA_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate my GWA?',
    answer:
      'Multiply each course grade by its units, add those weighted grades, then divide by total units: GWA = Σ(G×U) / Σ(U). Example: 1.50×3 + 2.00×3 + 1.75×2 = 14 over 8 units → GWA 1.75.',
  },
  {
    question: 'How is overall GWA calculated?',
    answer:
      'Overall GWA uses every included course the same way—sum of grade×units divided by total units. Do not average course GWAs without units.',
  },
  {
    question: 'What is the passing GWA in the Philippines?',
    answer:
      'Passing cutoffs differ by university and program. Many schools treat 3.00 as the lowest passing mark on a 1.00–5.00 scale, but always confirm your registrar’s policy.',
  },
  {
    question: 'What is the equivalent GPA of a 1.00 GWA?',
    answer:
      'A 1.00 GWA is typically excellent on the common Philippine scale. Converting to a US GPA needs an institution-specific equivalency—there is no single official map.',
  },
  {
    question: 'What is the difference between GWA and GPA?',
    answer:
      'Both are credit-weighted averages. GWA often uses Philippine 1.00–5.00 (lower better) or percent grades; GPA commonly uses 4.0 letter maps (higher better). Formulas are similar; scales differ.',
  },
  {
    question: 'Does GWA consider academic units?',
    answer:
      'Yes. Courses with more units pull the GWA more strongly than lighter subjects with the same grade.',
  },
  {
    question: 'Can I calculate GWA with different grading systems?',
    answer:
      'This tool supports 1.00–5.00 points, percentages, and illustrative letter maps. Use one system consistently and match your school’s conversions.',
  },
  {
    question: 'Can I calculate my GWA with decimal units?',
    answer:
      'Yes. Enter decimal units (for example 1.5) when your curriculum awards fractional credits; the weighted formula still applies.',
  },
  {
    question: 'What is a good GWA in college?',
    answer:
      'Honors, scholarships, and program standing depend on each school. Compare your result to your college’s published cutoffs rather than a universal “good” number.',
  },
  {
    question: 'Is GWA the same as a simple average?',
    answer:
      'No. A simple average ignores units. GWA weights each grade by academic units so heavier courses count more.',
  },
];

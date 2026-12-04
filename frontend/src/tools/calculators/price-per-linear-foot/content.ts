import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PPLF_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What is price per linear foot?' },
  { id: 'how-to-calc', label: 'How to calculate price per linear foot' },
  { id: 'similar', label: 'Other similar calculators' },
  { id: 'pplf-faq', label: 'Frequently Asked Questions' },
];

export const PPLF_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate the price per linear foot?',
    answer:
      'Determine the material length in linear feet (convert other units to feet first), take the total purchase cost, and divide: Price per linear foot = Total cost ÷ Material length in feet.',
  },
  {
    question:
      'What is the price per linear foot if the 20-foot material costs $100?',
    answer: '100 ÷ 20 = 5. The price per linear foot is $5.',
  },
  {
    question: 'Why is price per linear foot important?',
    answer:
      'Unit pricing helps compare materials of different lengths, plan budgets, estimate project costs, and choose the more economical option on a like-for-like length basis.',
  },
  {
    question: 'In which industries is price per linear foot commonly used?',
    answer:
      'Construction, carpentry, plumbing, electrical work, landscaping, manufacturing, and fabric or textile purchasing commonly price materials by linear foot.',
  },
  {
    question: 'What does linear foot mean?',
    answer:
      'A linear foot is one foot of length along a straight line—length only, not width or area.',
  },
  {
    question: 'How many inches are in a linear foot?',
    answer: '12 inches.',
  },
  {
    question: 'Can I calculate price per linear foot using meters?',
    answer:
      'Yes. Select meters as the length unit; the calculator converts to feet (1 m ≈ 3.280839895 ft) before computing price per linear foot.',
  },
  {
    question: 'What is the difference between linear feet and square feet?',
    answer:
      'Linear feet measure length. Square feet measure area (length × width). This calculator is for length only.',
  },
  {
    question: 'Can I compare two materials of different lengths?',
    answer:
      'Yes. Both options are converted to feet and compared by price per linear foot, not by total purchase price.',
  },
];

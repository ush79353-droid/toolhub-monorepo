import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DPMO_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'dpmo-what', label: 'What is DPMO, and what does it stand for?' },
  { id: 'dpmo-how', label: 'How to calculate DPMO: formula and example' },
  { id: 'dpmo-six', label: 'DPMO and Six Sigma relationship' },
  { id: 'dpmo-use', label: 'An example of how to use the DPMO calculator' },
  { id: 'dpmo-faq', label: 'FAQs' },
];

export const DPMO_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate DPMO?',
    answer:
      'DPMO = (defects ÷ (units × opportunities per unit)) × 1,000,000. Example: 20 ÷ (10,000 × 5) × 1,000,000 = 400.',
  },
  {
    question: 'How many DPMO is a 4 Sigma level?',
    answer:
      'Under the common 1.5-shift benchmark table, about 6,210 DPMO corresponds roughly to 4σ. Conventions differ—treat table values as approximate.',
  },
  {
    question: 'What does DPMO measure?',
    answer:
      'How many defects occur per one million defect opportunities—not necessarily per million units.',
  },
  {
    question: 'What is the formula for DPMO?',
    answer:
      'DPMO = (Number of Defects ÷ Total Opportunities) × 1,000,000, where Total Opportunities = Units × Opportunities per Unit.',
  },
  {
    question: 'What is the difference between DPMO and DPU?',
    answer:
      'DPU = defects ÷ units. DPMO = defects ÷ opportunities × 1e6. One unit can have many opportunities, so DPU and DPMO are not interchangeable.',
  },
  {
    question: 'What is considered a good DPMO score?',
    answer:
      'Lower is better. Context matters (industry, process, customer risk). Common Six Sigma tables cite ~3.4 DPMO near 6σ under the 1.5-shift convention.',
  },
  {
    question: 'What does 3.4 DPMO mean?',
    answer:
      'About 3.4 defects per million opportunities—the classic long-term 6σ benchmark with a 1.5σ shift. It is a convention, not a guarantee for every process.',
  },
  {
    question: 'How does DPMO relate to Six Sigma?',
    answer:
      'Six Sigma programs use DPMO (and related yields) to describe process performance and set improvement goals. Sigma level can be estimated from yield with a stated convention.',
  },
  {
    question: 'Can DPMO be zero?',
    answer:
      'Yes—if no defects are observed in the sample. That does not prove the process will never produce defects in larger volumes.',
  },
  {
    question: 'Can DPMO exceed one million?',
    answer:
      'Under the standard opportunity definition (defects ≤ opportunities), DPMO ≤ 1,000,000. This calculator rejects defects greater than total opportunities.',
  },
  {
    question: 'Why do we multiply by one million?',
    answer:
      'To express the defect opportunity rate on a “per million” scale that is easier to compare across processes.',
  },
  {
    question: 'What is a defect opportunity?',
    answer:
      'A defined chance for a defect to occur on a unit (for example each critical characteristic). One unit can have multiple opportunities.',
  },
];

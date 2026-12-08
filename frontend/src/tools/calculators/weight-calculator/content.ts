import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const WEIGHT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'wt-common', label: 'Common Weight' },
  { id: 'wt-why', label: 'Why We Have Different Ways to Measure Weight?' },
  { id: 'wt-faq', label: 'FAQs' },
];

export const WEIGHT_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I convert pounds to kilograms?',
    answer:
      '1 pound = 0.45359237 kg exactly. Enter the pound value, set From to Pound (lb) and To to Kilogram (kg).',
  },
  {
    question: 'Is weight the same as mass?',
    answer:
      'In everyday tools “weight” usually means mass. This calculator converts mass units only—not force (newtons).',
  },
  {
    question: 'What is the difference between US and UK tons?',
    answer:
      'A US short ton is 2,000 lb (907.18474 kg). A UK long ton is 2,240 lb (1,016.0469088 kg).',
  },
  {
    question: 'Can I convert solar mass or atomic mass units?',
    answer:
      'Yes. Both use approximate scientific constants (solar mass ≈ 1.9891×10³⁰ kg; u from CODATA).',
  },
];

export const COMMON_WEIGHT_ROWS: readonly {
  object: string;
  weight: string;
}[] = [
  {
    object: 'Milky Way Galaxy',
    weight:
      '1.5357 × 10⁴² kg or approximately 5.8 × 10¹¹ solar masses',
  },
  { object: 'Sun', weight: '1.9891 × 10³⁰ kg' },
  { object: 'Earth', weight: '5.9736 × 10²⁴ kg' },
  { object: 'Moon', weight: '7.3477 × 10²² kg' },
  {
    object: 'Atomic Mass Unit (u)',
    weight: '1.6605392782 × 10⁻²⁷ kg',
  },
  {
    object: 'Neutron',
    weight: '1.67492729(28) × 10⁻²⁷ kg',
  },
  {
    object: 'Proton',
    weight: '1.672621637(83) × 10⁻²⁷ kg',
  },
  {
    object: 'Electron',
    weight: '9.10938215(45) × 10⁻³¹ kg',
  },
];

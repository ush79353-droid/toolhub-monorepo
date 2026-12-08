import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HEIGHT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'height-intro', label: 'Height Calculator' },
  { id: 'height-how-tall', label: 'How tall will I be?' },
  { id: 'height-predict', label: "Predicting a child's adult height" },
  { id: 'height-taller', label: 'How to get taller?' },
  { id: 'height-faq', label: 'FAQs' },
];

export const HEIGHT_FAQS: readonly FAQItem[] = [
  {
    question: 'How accurate is the mid-parental height method?',
    answer:
      'It is a simple genetic estimate with a typical indicative range around ±8.5 cm. Individual outcomes vary with nutrition, health, hormones, and environment. It is not a clinical diagnosis.',
  },
  {
    question: 'Why ask for the child’s age, height, and weight?',
    answer:
      'Those fields provide context for discussion. This tool’s numeric prediction still uses mid-parental height. Validated methods such as Khamis–Roche or bone-age assessment need reference data and clinical interpretation we do not claim here.',
  },
  {
    question: 'Do boys and girls use different formulas?',
    answer:
      'Yes. Mid-parental height adds 13 cm for boys and subtracts 13 cm for girls before averaging parental heights (in centimeters).',
  },
  {
    question: 'Can I convert height between feet/inches and centimeters?',
    answer:
      'Yes — use the Height Converter panels on this page (1 inch = 2.54 cm).',
  },
  {
    question: 'Will exercise or supplements make me taller after puberty?',
    answer:
      'Once growth plates close, natural bone-length increase generally stops. Focus on nutrition, sleep, and health during childhood growth; avoid unproven height products. See a clinician for abnormal growth concerns.',
  },
];

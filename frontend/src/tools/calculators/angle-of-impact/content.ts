import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AOI_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'forensics-science',
    label: 'Forensics: The Science in Crime Scenes',
  },
  {
    id: 'what-we-calculate',
    label: 'What Do We Calculate With the Angle of Impact of Blood Droplets?',
  },
  {
    id: 'what-is-angle',
    label: 'What Is the Angle of Impact of a Blood Spatter?',
  },
  {
    id: 'how-to-calculate',
    label: 'How to Calculate the Angle of Impact of Blood Spatter',
  },
  {
    id: 'pulling-strings',
    label: 'Pulling the Right Strings: How to Use the Calculator',
  },
  {
    id: 'how-to-use',
    label: 'How to Use Our Angle of Impact Calculator',
  },
  {
    id: 'diy-forensics',
    label: "DIY Forensics: Home's Holmes",
  },
  { id: 'the-verdict', label: 'The Verdict' },
  { id: 'angle-impact-faq', label: 'FAQs' },
];

export const AOI_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the angle of impact?',
    answer:
      'It is the angle between the direction of travel of a droplet and the surface it strikes, estimated here from an elliptical stain’s width and length.',
  },
  {
    question: 'How do I calculate the angle of impact?',
    answer:
      'Use α = arcsin(width / length), with both measurements of the same stain in compatible units. Convert the result from radians to degrees.',
  },
  {
    question:
      'What is the angle of impact of a spatter of 1 cm long and 1 cm wide?',
    answer:
      'The width-to-length ratio is 1. arcsin(1) = 90°. The idealized stain is circular under this model.',
  },
  {
    question: 'What is the significance of the angle of impact?',
    answer:
      'It provides geometric information about how elongated an elliptical stain is relative to a flat surface. Alone, it does not reconstruct a scene or prove a trajectory.',
  },
  {
    question: 'What does a low angle of impact mean?',
    answer:
      'Under the simplified model, a lower calculated angle corresponds to a more elongated stain (smaller width/length ratio).',
  },
  {
    question: 'What does a 90-degree impact angle mean?',
    answer:
      'Width equals length (ratio = 1). The idealized stain appears circular for a near-perpendicular impact on a flat surface.',
  },
  {
    question: 'Can I calculate the angle using millimeters or inches?',
    answer:
      'Yes. The formula uses a ratio, so any consistent units work. This calculator converts length and width to millimeters internally when units differ.',
  },
  {
    question:
      'Can this calculator determine the exact direction of blood travel?',
    answer:
      'No. The impact angle alone does not establish complete direction of travel or the origin of a droplet.',
  },
  {
    question: 'Is the calculation accurate for irregular stains?',
    answer:
      'Irregular, distorted, merged, or poorly defined stains may yield unreliable estimates. The model assumes a reasonably measurable ellipse.',
  },
  {
    question:
      'Is the angle of impact sufficient to reconstruct a crime scene?',
    answer:
      'No. Professional interpretation requires additional evidence, context, and appropriate forensic methodology beyond a single ratio.',
  },
];

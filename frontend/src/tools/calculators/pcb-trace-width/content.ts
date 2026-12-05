import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PTW_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ptw-overview', label: 'PCB traces — a brief overview' },
  { id: 'ptw-how-wide', label: 'How wide should PCB traces be?' },
  {
    id: 'ptw-formula',
    label: 'How to calculate the width of a PCB trace?',
  },
  {
    id: 'ptw-use',
    label: 'How to use the PCB trace width calculator?',
  },
  {
    id: 'ptw-related',
    label: 'Additional calculators for your electronics projects',
  },
];

export const PTW_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate PCB trace width?',
    answer:
      'Using IPC-2221: compute A = (I / (k·ΔT^0.44))^(1/0.725) in mil², then W = A/T with T in mils. External k=0.048; internal k=0.024.',
  },
  {
    question: 'Why do internal and external traces differ?',
    answer:
      'External copper cools to air more effectively. IPC-2221 uses roughly twice the k for outer layers, so the same current needs less width externally.',
  },
  {
    question: 'Does copper thickness affect required width?',
    answer:
      'Yes—thicker copper (e.g. 2 oz vs 1 oz) increases cross-section per unit width, so required W decreases for the same I and ΔT.',
  },
  {
    question: 'What temperature rise should I allow?',
    answer:
      'Common design budgets are 10 °C or 20 °C above ambient. Higher allowed ΔT reduces required width under IPC-2221 but raises operating temperature.',
  },
  {
    question: 'Is IPC-2221 the same as IPC-2152?',
    answer:
      'No. This calculator uses the legacy IPC-2221 chart fit. IPC-2152 is a newer thermal model requiring more board parameters and is not claimed here.',
  },
  {
    question: 'How is copper oz/ft² converted?',
    answer:
      'This tool uses 1 oz/ft² ≡ 35 µm (≈1.378 mil), a common PCB convention. Switch units without changing the physical thickness.',
  },
  {
    question: 'How do I get resistance and voltage drop?',
    answer:
      'Enter optional trace length under additional inputs. Then R = ρ(T)·L/A, V = I·R, and P = I²·R use the required cross-section and your current.',
  },
  {
    question: 'What is operating temperature?',
    answer:
      'T_operating ≈ T_ambient + ΔT, where ΔT is the temperature rise you specified for the IPC-2221 sizing.',
  },
];

import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DW_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'dw-what',
    label: 'What is and how to calculate dimensional weight?',
  },
  { id: 'dw-ups', label: 'UPS dimensional weight calculator' },
  { id: 'dw-fedex', label: 'FedEx dimensional weight calculator' },
  { id: 'dw-usps', label: 'USPS calculator' },
  { id: 'dw-example', label: 'Example of calculations' },
  { id: 'dw-faq', label: 'FAQs' },
];

export const DW_FAQS: readonly FAQItem[] = [
  {
    question: 'How can I minimize the dimensional weight of packages?',
    answer:
      'Use the smallest box that safely fits the item, avoid excess void fill, and measure accurately. Lower volume lowers DIM weight for a given divisor.',
  },
  {
    question: 'How can I calculate dimensional weight in lbs?',
    answer:
      'With inches: (L × W × H) ÷ divisor. Illustrative UPS/FedEx often use 139; USPS Priority-style examples use 166. Then take max(actual lb, DIM lb) when the rule applies.',
  },
  {
    question: 'What is the best package size for a dimensional factor of 139?',
    answer:
      'There is no single “best” size. For a target DIM weight W, volume ≈ W × 139 in³. Choose dimensions whose product is near that volume while protecting the product.',
  },
  {
    question: 'What is dimensional weight?',
    answer:
      'A volume-based shipping weight: package cubic size divided by a carrier divisor. Carriers may bill the greater of actual and dimensional weight.',
  },
  {
    question: 'What is the difference between actual and dimensional weight?',
    answer:
      'Actual weight is measured on a scale. Dimensional weight comes from size. Billable weight is typically the larger of the two when DIM rules apply.',
  },
  {
    question: 'How do UPS and FedEx calculate dimensional weight?',
    answer:
      'Common educational form: in³ ÷ 139 (or cm³ ÷ a metric divisor). Exact factors and rounding depend on service and contract—override factors in this tool as needed.',
  },
  {
    question: 'Does USPS use dimensional weight?',
    answer:
      'For some products (often Priority Mail / Express under size rules), yes. This calculator applies an educational longest-side > 12 in gate and illustrative divisor 166—not a full USPS tariff engine.',
  },
  {
    question: 'What is the dimensional weight formula?',
    answer:
      'Dimensional weight = (Length × Width × Height) ÷ dimensional factor, after converting to the units the factor expects (in³/lb or cm³/kg).',
  },
  {
    question: 'How do I convert dimensional weight from kg to lb?',
    answer:
      'Multiply kg by ≈2.20462. Or switch this calculator to in/lb so results display in pounds.',
  },
  {
    question: 'Which weight do shipping companies charge?',
    answer:
      'Usually the billable weight: max(actual, dimensional) when DIM applies, subject to minimums and rounding. Always confirm with the carrier quote.',
  },
  {
    question: 'Does package size affect shipping cost?',
    answer:
      'Yes—larger boxes raise dimensional weight even if light, which can raise cost under DIM pricing.',
  },
  {
    question: 'How do I reduce my package shipping costs?',
    answer:
      'Right-size packaging, compare carriers’ billable weights here, and verify live rates. This tool estimates DIM math; it does not quote postage.',
  },
];

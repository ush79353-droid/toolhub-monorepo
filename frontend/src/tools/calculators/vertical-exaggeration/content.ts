import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { parseMapScale, verticalExaggeration } from './calculation';

export const VE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 've-what', label: 'What is a vertical exaggeration?' },
  { id: 've-formula', label: 'What is the vertical exaggeration formula?' },
  { id: 've-how', label: 'How to calculate vertical exaggeration?' },
  { id: 've-faq', label: 'FAQs' },
];

const vs = parseMapScale('1/200')!;
const hs = parseMapScale('1/4000')!;
const ve = verticalExaggeration(vs.value, hs.value);

export const EXAMPLES = {
  vs,
  hs,
  ve,
  equal: verticalExaggeration(
    parseMapScale('1/1000')!.value,
    parseMapScale('1/1000')!.value,
  ),
  compress: verticalExaggeration(
    parseMapScale('1/2000')!.value,
    parseMapScale('1/1000')!.value,
  ),
  decimal: verticalExaggeration(
    parseMapScale('0.005')!.value,
    parseMapScale('0.001')!.value,
  ),
};

export const VE_FAQS: readonly FAQItem[] = [
  {
    question: 'What does a vertical exaggeration of 20× mean?',
    answer:
      'Vertical features are drawn twenty times taller relative to the horizontal scale than equal-scale geometry would show. VS/HS = 20 after both scales are normalized.',
  },
  {
    question: 'How do I enter 1:200 as a scale?',
    answer:
      'Type 1/200 or 1:200. You can also enter 200 (denominator-only → 1/200) or the decimal 0.005.',
  },
  {
    question: 'What if VE is less than 1?',
    answer:
      'That is vertical compression — elevation is squashed relative to the horizontal scale (for example 0.5×).',
  },
  {
    question: 'When is VE = 1?',
    answer:
      'When vertical and horizontal representative fractions are equal after normalization — no exaggeration or compression.',
  },
];

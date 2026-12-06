import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LDL_TOC: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is LDL?' },
  { id: 'formula', label: 'Friedewald & Martin/Hopkins' },
  { id: 'limits', label: 'Limits & Fasting' },
  { id: 'faq', label: 'FAQ' },
];

export const LDL_FAQS = [
  {
    question: 'What is the Friedewald LDL formula?',
    answer:
      'In mg/dL: LDL ≈ total cholesterol − HDL − triglycerides/5. In mmol/L: LDL ≈ TC − HDL − TG/2.2. It is an indirect estimate, not a direct assay.',
  },
  {
    question: 'When is Friedewald unreliable?',
    answer:
      'Common teaching lists non-fasting samples, triglycerides above about 400 mg/dL, very low triglycerides, and type III hyperlipoproteinemia. Above 400 mg/dL this tool uses Martin/Hopkins instead of Friedewald.',
  },
  {
    question: 'What is the Martin/Hopkins method?',
    answer:
      'LDL = non-HDL − triglycerides/novel factor, where the novel factor is chosen from triglyceride and non-HDL strata (Martin SS et al., JAMA 2013; Merck Manual professional calculator).',
  },
  {
    question: 'How do mg/dL and mmol/L relate?',
    answer:
      'Cholesterol species convert with NCBI factor 38.67; triglycerides use 88.57 (NCBI Bookshelf NBK83505). All panel fields share one unit setting so values are never mixed silently.',
  },
] as const;
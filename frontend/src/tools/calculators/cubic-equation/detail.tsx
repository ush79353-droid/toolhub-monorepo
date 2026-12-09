import type { ToolPageDetail } from '@/tools/page-detail';
import { CubicEquationGuideArticle } from './CubicEquationGuideArticle';
import { CU_FAQS, CU_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Solve ax³ + bx² + cx + d = 0 — three real or one real + two complex roots, with discriminant and Cardano/trig steps.',
  asideAriaLabel: 'Interactive Cubic Equation Calculator',
  tocItems: CU_TOC_ITEMS,
  GuideArticle: CubicEquationGuideArticle,
  faqs: CU_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

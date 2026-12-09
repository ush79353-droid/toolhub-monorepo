import type { ToolPageDetail } from '@/tools/page-detail';
import { QuadraticFormulaGuideArticle } from './QuadraticFormulaGuideArticle';
import { QF_FAQS, QF_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Solve ax² + bx + c = 0 (or vertex/factored forms) — discriminant, exact or decimal roots, vertex, and parabola graph.',
  asideAriaLabel: 'Interactive Quadratic Formula Calculator',
  tocItems: QF_TOC_ITEMS,
  GuideArticle: QuadraticFormulaGuideArticle,
  faqs: QF_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

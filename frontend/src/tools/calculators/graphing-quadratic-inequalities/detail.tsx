import type { ToolPageDetail } from '@/tools/page-detail';
import { GraphingQuadraticInequalitiesGuideArticle } from './GraphingQuadraticInequalitiesGuideArticle';
import { GQI_FAQS, GQI_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Solve ax² + bx + c ⊕ 0 with roots, vertex, interval notation, and a live parabola graph.',
  asideAriaLabel: 'Interactive Graphing Quadratic Inequalities Calculator',
  tocItems: GQI_TOC_ITEMS,
  GuideArticle: GraphingQuadraticInequalitiesGuideArticle,
  faqs: GQI_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

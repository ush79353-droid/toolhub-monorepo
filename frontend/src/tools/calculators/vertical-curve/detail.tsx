import type { ToolPageDetail } from '@/tools/page-detail';
import { VerticalCurveGuideArticle } from './VerticalCurveGuideArticle';
import { VERTICAL_CURVE_FAQS, VERTICAL_CURVE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute elevations on a symmetric parabolic vertical curve from BVC, grades, and length.',
  asideAriaLabel: 'Interactive Vertical Curve Calculator',
  tocItems: VERTICAL_CURVE_TOC,
  GuideArticle: VerticalCurveGuideArticle,
  faqs: VERTICAL_CURVE_FAQS,
  countryRules: null,
};

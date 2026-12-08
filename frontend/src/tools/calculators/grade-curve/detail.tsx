import type { ToolPageDetail } from '@/tools/page-detail';
import { GradeCurveGuideArticle } from './GradeCurveGuideArticle';
import { GRADE_CURVE_FAQS, GRADE_CURVE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Curve exam scores with linear, ratio, bell, or square-root methods and compare original vs adjusted grades — confirm your institution’s policy.',
  asideAriaLabel: 'Interactive Grade Curve Calculator',
  tocItems: GRADE_CURVE_TOC_ITEMS,
  GuideArticle: GradeCurveGuideArticle,
  faqs: GRADE_CURVE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

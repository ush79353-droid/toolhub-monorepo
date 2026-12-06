import type { ToolPageDetail } from '@/tools/page-detail';
import { VldlGuideArticle } from './VldlGuideArticle';
import { VLDL_FAQS, VLDL_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate VLDL cholesterol from triglycerides with Friedewald and Wilson formulas. Educational only.',
  asideAriaLabel: 'Interactive VLDL Calculator',
  tocItems: VLDL_TOC_ITEMS,
  GuideArticle: VldlGuideArticle,
  faqs: VLDL_FAQS,
  countryRules: null,
};

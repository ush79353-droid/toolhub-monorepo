import type { ToolPageDetail } from '@/tools/page-detail';
import { FireFlowGuideArticle } from './FireFlowGuideArticle';
import { FIRE_FLOW_FAQS, FIRE_FLOW_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate required fire flow with NFA or ISU methods (planning only).',
  asideAriaLabel: 'Interactive Fire Flow Calculator',
  tocItems: FIRE_FLOW_TOC,
  GuideArticle: FireFlowGuideArticle,
  faqs: FIRE_FLOW_FAQS,
  countryRules: null,
};

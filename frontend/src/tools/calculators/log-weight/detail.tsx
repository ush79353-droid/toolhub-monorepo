import type { ToolPageDetail } from '@/tools/page-detail';
import { LogWeightGuideArticle } from './LogWeightGuideArticle';
import { LOG_WEIGHT_FAQS, LOG_WEIGHT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate green log or board weight with Huber volume and species density.',
  asideAriaLabel: 'Interactive Log Weight Calculator',
  tocItems: LOG_WEIGHT_TOC,
  GuideArticle: LogWeightGuideArticle,
  faqs: LOG_WEIGHT_FAQS,
  countryRules: null,
};

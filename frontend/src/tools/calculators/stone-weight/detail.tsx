import type { ToolPageDetail } from '@/tools/page-detail';
import { StoneWeightGuideArticle } from './StoneWeightGuideArticle';
import { STONE_WEIGHT_FAQS, STONE_WEIGHT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate stone volume and weight for circular or rectangular pieces by material density.',
  asideAriaLabel: 'Interactive Stone Weight Calculator',
  tocItems: STONE_WEIGHT_TOC,
  GuideArticle: StoneWeightGuideArticle,
  faqs: STONE_WEIGHT_FAQS,
  countryRules: null,
};

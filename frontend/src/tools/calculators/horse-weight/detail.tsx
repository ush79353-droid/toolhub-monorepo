import type { ToolPageDetail } from '@/tools/page-detail';
import { HorseWeightGuideArticle } from './HorseWeightGuideArticle';
import { HORSE_WEIGHT_FAQS, HORSE_WEIGHT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate horse weight from height, neck, girth, and length by horse type.',
  asideAriaLabel: 'Interactive Horse Weight Calculator',
  tocItems: HORSE_WEIGHT_TOC,
  GuideArticle: HorseWeightGuideArticle,
  faqs: HORSE_WEIGHT_FAQS,
  countryRules: null,
};

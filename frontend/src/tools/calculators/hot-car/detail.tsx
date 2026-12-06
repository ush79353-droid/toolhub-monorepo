import type { ToolPageDetail } from '@/tools/page-detail';
import { HotCarGuideArticle } from './HotCarGuideArticle';
import { HOT_CAR_FAQS, HOT_CAR_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Illustrate how fast a parked vehicle can heat up on sunny days — with published cabin-rise data, optional cloud or solar inputs, and an educational child core-temperature reference. Never leave children or pets unattended.',
  asideAriaLabel: 'Interactive Hot Car Calculator',
  tocItems: HOT_CAR_TOC,
  GuideArticle: HotCarGuideArticle,
  faqs: HOT_CAR_FAQS,
  countryRules: null,
};
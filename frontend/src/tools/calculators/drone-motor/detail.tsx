import type { ToolPageDetail } from '@/tools/page-detail';
import { DroneMotorGuideArticle } from './DroneMotorGuideArticle';
import { DM_FAQS, DM_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Size motors from all-up weight and thrust-to-weight ratio—total required thrust and thrust per motor for your multirotor layout.',
  asideAriaLabel: 'Interactive Drone Motor Calculator',
  tocItems: DM_TOC_ITEMS,
  GuideArticle: DroneMotorGuideArticle,
  faqs: DM_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


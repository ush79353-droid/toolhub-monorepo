import type { ToolPageDetail } from '@/tools/page-detail';
import { SmokingRecoveryGuideArticle } from './SmokingRecoveryGuideArticle';
import {
  SMOKING_RECOVERY_FAQS,
  SMOKING_RECOVERY_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Map quit-date recovery milestones and estimate life-years gained from published population models.',
  asideAriaLabel: 'Interactive Smoking Recovery calculator',
  tocItems: SMOKING_RECOVERY_TOC_ITEMS,
  GuideArticle: SmokingRecoveryGuideArticle,
  faqs: SMOKING_RECOVERY_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


import type { ToolPageDetail } from '@/tools/page-detail';
import { PrivacyFenceGuideArticle } from './PrivacyFenceGuideArticle';
import { PRIVACY_FENCE_FAQS, PRIVACY_FENCE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate privacy fence posts, rails, and pickets from length, spacing, height, and picket size. Educational estimate only.',
  asideAriaLabel: 'Interactive Privacy Fence Calculator',
  tocItems: PRIVACY_FENCE_TOC,
  GuideArticle: PrivacyFenceGuideArticle,
  faqs: PRIVACY_FENCE_FAQS,
  countryRules: null,
};

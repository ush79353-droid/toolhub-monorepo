import type { ToolPageDetail } from '@/tools/page-detail';
import { SocialDistancingCoronavirusGuideArticle } from './SocialDistancingCoronavirusGuideArticle';
import {
  SOCIAL_DISTANCING_FAQS,
  SOCIAL_DISTANCING_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Archived COVID-19 social distancing page — live controls retired; see the related SIR model.',
  asideAriaLabel: 'Social Distancing Calculator archival notice',
  tocItems: SOCIAL_DISTANCING_TOC_ITEMS,
  GuideArticle: SocialDistancingCoronavirusGuideArticle,
  faqs: SOCIAL_DISTANCING_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


import type { ToolPageDetail } from '@/tools/page-detail';
import { HandSanitizerCoronavirusGuideArticle } from './HandSanitizerCoronavirusGuideArticle';
import { HAND_SANITIZER_FAQS, HAND_SANITIZER_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate hand sanitizer volume and bottles for a household — educational inventory planning.',
  asideAriaLabel: 'Interactive Hand Sanitizer Calculator - Coronavirus',
  tocItems: HAND_SANITIZER_TOC_ITEMS,
  GuideArticle: HandSanitizerCoronavirusGuideArticle,
  faqs: HAND_SANITIZER_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


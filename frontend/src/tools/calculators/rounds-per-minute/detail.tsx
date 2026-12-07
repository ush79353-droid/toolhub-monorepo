import type { ToolPageDetail } from '@/tools/page-detail';
import { RoundsPerMinuteGuideArticle } from './RoundsPerMinuteGuideArticle';
import { RPM_FAQS, RPM_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert a round count and elapsed time into rounds per minute—seconds, minutes, or hours in; educational rate math only.',
  asideAriaLabel: 'Interactive Rounds per Minute Calculator',
  tocItems: RPM_TOC_ITEMS,
  GuideArticle: RoundsPerMinuteGuideArticle,
  faqs: RPM_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


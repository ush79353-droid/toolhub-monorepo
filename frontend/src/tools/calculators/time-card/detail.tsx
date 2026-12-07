import type { ToolPageDetail } from '@/tools/page-detail';
import { TimeCardGuideArticle } from './TimeCardGuideArticle';
import { TIME_CARD_FAQS, TIME_CARD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate working hours, subtract breaks, track weekly timesheets, and estimate regular and overtime pay.',
  asideAriaLabel: 'Interactive Time Card Calculator',
  tocItems: TIME_CARD_TOC_ITEMS,
  GuideArticle: TimeCardGuideArticle,
  faqs: TIME_CARD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


import type { ToolPageDetail } from '@/tools/page-detail';
import { SunscreenGuideArticle } from './SunscreenGuideArticle';
import { SS_FAQS, SS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate sunscreen per application, daily and trip totals, bottle counts, and optional costs from body size, exposed coverage, and reapplication schedules—quantity planning only, not medical advice.',
  asideAriaLabel: 'Interactive Sunscreen Calculator',
  tocItems: SS_TOC_ITEMS,
  GuideArticle: SunscreenGuideArticle,
  faqs: SS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


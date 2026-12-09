import type { ToolPageDetail } from '@/tools/page-detail';
import { TimePercentageGuideArticle } from './TimePercentageGuideArticle';
import { TP_FAQS, TP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'See what share one duration is of another — hours, minutes, days, and more, with automatic unit conversion.',
  asideAriaLabel: 'Interactive Time Percentage Calculator',
  tocItems: TP_TOC_ITEMS,
  GuideArticle: TimePercentageGuideArticle,
  faqs: TP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

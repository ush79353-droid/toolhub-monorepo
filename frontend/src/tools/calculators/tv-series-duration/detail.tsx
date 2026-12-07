import type { ToolPageDetail } from '@/tools/page-detail';
import { TVSeriesDurationGuideArticle } from './TVSeriesDurationGuideArticle';
import { TVS_FAQS, TVS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate total TV series runtime from episode length, seasons, and optional skip settings—then plan a binge schedule and estimated finish date without confusing continuous watch time with calendar days.',
  asideAriaLabel: 'Interactive TV Series Duration Calculator',
  tocItems: TVS_TOC_ITEMS,
  GuideArticle: TVSeriesDurationGuideArticle,
  faqs: TVS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


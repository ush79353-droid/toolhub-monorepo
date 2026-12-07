import type { ToolPageDetail } from '@/tools/page-detail';
import { MonthGuideArticle } from './MonthGuideArticle';
import { MO_FAQS, MO_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate complete calendar months and remaining days between two dates with leap-year-aware month arithmetic.',
  asideAriaLabel: 'Interactive Month Calculator',
  tocItems: MO_TOC_ITEMS,
  GuideArticle: MonthGuideArticle,
  faqs: MO_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


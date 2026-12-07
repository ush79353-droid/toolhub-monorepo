import type { ToolPageDetail } from '@/tools/page-detail';
import { SixMonthGuideArticle } from './SixMonthGuideArticle';
import { SIX_MONTH_FAQS, SIX_MONTH_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find dates six calendar months before or after any date—never a fixed 180-day guess.',
  asideAriaLabel: 'Interactive 6 Month Calculator',
  tocItems: SIX_MONTH_TOC_ITEMS,
  GuideArticle: SixMonthGuideArticle,
  faqs: SIX_MONTH_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


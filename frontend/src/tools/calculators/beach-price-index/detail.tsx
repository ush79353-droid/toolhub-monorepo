import type { ToolPageDetail } from '@/tools/page-detail';
import { BeachPriceIndexGuideArticle } from './BeachPriceIndexGuideArticle';
import { BEACH_PRICE_FAQS, BEACH_PRICE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate everyday beach-day costs with a six-item price basket, compare destinations, and plan vacation quantities against a budget.',
  asideAriaLabel: 'Interactive Beach Price Index Calculator',
  tocItems: BEACH_PRICE_TOC_ITEMS,
  GuideArticle: BeachPriceIndexGuideArticle,
  faqs: BEACH_PRICE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


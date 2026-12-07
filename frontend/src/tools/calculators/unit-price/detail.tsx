import type { ToolPageDetail } from '@/tools/page-detail';
import { UnitPriceGuideArticle } from './UnitPriceGuideArticle';
import { UNIT_PRICE_FAQS, UNIT_PRICE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compare unit prices by weight, volume, length, area, or item—with discounts, tax, fees, and savings—using one shared currency (denomination only; no FX).',
  asideAriaLabel: 'Interactive Unit Price Calculator',
  tocItems: UNIT_PRICE_TOC_ITEMS,
  GuideArticle: UnitPriceGuideArticle,
  faqs: UNIT_PRICE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


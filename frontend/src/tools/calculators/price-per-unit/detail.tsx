import type { ToolPageDetail } from '@/tools/page-detail';
import { PricePerUnitGuideArticle } from './PricePerUnitGuideArticle';
import { PPU_FAQS, PPU_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate price per unit by weight, volume, item, length, or area. Compare two products and find the cheaper unit price.',
  asideAriaLabel: 'Interactive Price Per Unit Calculator',
  tocItems: PPU_TOC_ITEMS,
  GuideArticle: PricePerUnitGuideArticle,
  faqs: PPU_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


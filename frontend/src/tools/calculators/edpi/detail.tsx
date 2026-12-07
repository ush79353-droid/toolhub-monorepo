import type { ToolPageDetail } from '@/tools/page-detail';
import { EdpiGuideArticle } from './EdpiGuideArticle';
import { EDPI_FAQS, EDPI_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate effective DPI from mouse DPI and in-game sensitivity—with Fortnite percentage conversion, CS2, Valorant, and custom multipliers.',
  asideAriaLabel: 'Interactive eDPI Calculator',
  tocItems: EDPI_TOC_ITEMS,
  GuideArticle: EdpiGuideArticle,
  faqs: EDPI_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


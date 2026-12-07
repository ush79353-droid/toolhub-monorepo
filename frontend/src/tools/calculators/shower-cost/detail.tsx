import type { ToolPageDetail } from '@/tools/page-detail';
import { ShowerCostGuideArticle } from './ShowerCostGuideArticle';
import { SC_FAQS, SC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate shower water use, supply and wastewater charges, heating energy, and household daily to annual costs—with optional water-saving comparisons and duration tables.',
  asideAriaLabel: 'Interactive Shower Cost Calculator',
  tocItems: SC_TOC_ITEMS,
  GuideArticle: ShowerCostGuideArticle,
  faqs: SC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


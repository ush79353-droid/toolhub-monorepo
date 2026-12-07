import type { ToolPageDetail } from '@/tools/page-detail';
import { GroceryGuideArticle } from './GroceryGuideArticle';
import { GROCERY_FAQS, GROCERY_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Plan household grocery budgets from income and spending frequency, then total shopping lists with quantities, discounts, optional tax, category breakdown, and unit-price comparison.',
  asideAriaLabel: 'Interactive Grocery Calculator',
  tocItems: GROCERY_TOC_ITEMS,
  GuideArticle: GroceryGuideArticle,
  faqs: GROCERY_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


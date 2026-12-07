import type { ToolPageDetail } from '@/tools/page-detail';
import { PeriodProductsCostGuideArticle } from './PeriodProductsCostGuideArticle';
import { PERIOD_PRODUCTS_FAQS, PERIOD_PRODUCTS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate menstrual product costs per period, month, year, and multi-year horizon—compare disposable and reusable options with inclusive, privacy-conscious budgeting tools.',
  asideAriaLabel: 'Interactive Period Products Cost Calculator',
  tocItems: PERIOD_PRODUCTS_TOC_ITEMS,
  GuideArticle: PeriodProductsCostGuideArticle,
  faqs: PERIOD_PRODUCTS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


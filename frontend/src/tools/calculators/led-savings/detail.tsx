import type { ToolPageDetail } from '@/tools/page-detail';
import { LedSavingsGuideArticle } from './LedSavingsGuideArticle';
import { LED_SAVINGS_FAQS, LED_SAVINGS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compare LED and regular light bulbs for electricity costs, replacement expenses, lifetime ownership savings, and break-even time—using your own tariffs and prices.',
  asideAriaLabel: 'Interactive LED Savings Calculator',
  tocItems: LED_SAVINGS_TOC_ITEMS,
  GuideArticle: LedSavingsGuideArticle,
  faqs: LED_SAVINGS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


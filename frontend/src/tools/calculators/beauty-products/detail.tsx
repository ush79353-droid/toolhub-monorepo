import type { ToolPageDetail } from '@/tools/page-detail';
import { BeautyProductsGuideArticle } from './BeautyProductsGuideArticle';
import { BP_FAQS, BP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate beauty product applications, lifespan, cost per use, replacement timing, and amortized monthly or yearly spend—with optional comparison and shelf-life limits you provide.',
  asideAriaLabel: 'Interactive Beauty Products Calculator',
  tocItems: BP_TOC_ITEMS,
  GuideArticle: BeautyProductsGuideArticle,
  faqs: BP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


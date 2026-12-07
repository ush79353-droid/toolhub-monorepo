import type { ToolPageDetail } from '@/tools/page-detail';
import { FreightClassGuideArticle } from './FreightClassGuideArticle';
import { FREIGHT_CLASS_FAQS, FREIGHT_CLASS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate US LTL freight class from pallet dimensions and weight using a density-based NMFC reference table, then optionally estimate cost from your rate per 100 lb.',
  asideAriaLabel: 'Interactive Freight Class Calculator',
  tocItems: FREIGHT_CLASS_TOC_ITEMS,
  GuideArticle: FreightClassGuideArticle,
  faqs: FREIGHT_CLASS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


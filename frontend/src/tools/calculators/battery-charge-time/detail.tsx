import type { ToolPageDetail } from '@/tools/page-detail';
import { BatteryChargeTimeGuideArticle } from './BatteryChargeTimeGuideArticle';
import { BCT_FAQS, BCT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate battery charging time from capacity, charging current, state of charge, and battery type.',
  asideAriaLabel: 'Interactive Battery Charge Time Calculator',
  tocItems: BCT_TOC_ITEMS,
  GuideArticle: BatteryChargeTimeGuideArticle,
  faqs: BCT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


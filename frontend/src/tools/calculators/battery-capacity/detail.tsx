import type { ToolPageDetail } from '@/tools/page-detail';
import { BatteryCapacityGuideArticle } from './BatteryCapacityGuideArticle';
import { BC_FAQS, BC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate stored energy from voltage and amp-hours, then estimate C-rate, charging time, discharge time, and runtime with optional depth of discharge.',
  asideAriaLabel: 'Interactive Battery Capacity Calculator',
  tocItems: BC_TOC_ITEMS,
  GuideArticle: BatteryCapacityGuideArticle,
  faqs: BC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


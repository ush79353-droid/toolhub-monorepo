import type { ToolPageDetail } from '@/tools/page-detail';
import { DimensionalWeightGuideArticle } from './DimensionalWeightGuideArticle';
import { DW_FAQS, DW_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate UPS, FedEx, and USPS dimensional (volumetric) weight from package L×W×H, compare with actual weight, and see billable weight—illustrative divisors, not live carrier quotes.',
  asideAriaLabel: 'Interactive Dimensional Weight Calculator',
  tocItems: DW_TOC_ITEMS,
  GuideArticle: DimensionalWeightGuideArticle,
  faqs: DW_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


import type { ToolPageDetail } from '@/tools/page-detail';
import { BacteriaGrowthGuideArticle } from './BacteriaGrowthGuideArticle';
import { BACTERIA_GROWTH_FAQS, BACTERIA_GROWTH_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Solve exponential bacterial growth for N(0), N(t), rate, time, and doubling time.',
  asideAriaLabel: 'Interactive Bacteria Growth / Generation Time Calculator',
  tocItems: BACTERIA_GROWTH_TOC,
  GuideArticle: BacteriaGrowthGuideArticle,
  faqs: BACTERIA_GROWTH_FAQS,
  countryRules: null,
};

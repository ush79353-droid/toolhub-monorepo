import type { ToolPageDetail } from '@/tools/page-detail';
import { CornYieldGuideArticle } from './CornYieldGuideArticle';
import { CORN_YIELD_FAQS, CORN_YIELD_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate corn bushels from a 1/1000-acre sample and kernel size.',
  asideAriaLabel: 'Interactive Corn Yield Calculator',
  tocItems: CORN_YIELD_TOC,
  GuideArticle: CornYieldGuideArticle,
  faqs: CORN_YIELD_FAQS,
  countryRules: null,
};

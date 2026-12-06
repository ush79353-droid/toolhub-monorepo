import type { ToolPageDetail } from '@/tools/page-detail';
import { DrywallGuideArticle } from './DrywallGuideArticle';
import { DRYWALL_FAQS, DRYWALL_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate drywall panels from room size, ceiling, openings, panel size, and waste. Educational estimate only.',
  asideAriaLabel: 'Interactive Drywall Calculator',
  tocItems: DRYWALL_TOC,
  GuideArticle: DrywallGuideArticle,
  faqs: DRYWALL_FAQS,
  countryRules: null,
};

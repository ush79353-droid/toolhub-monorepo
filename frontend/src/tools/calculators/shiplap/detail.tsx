import type { ToolPageDetail } from '@/tools/page-detail';
import { ShiplapGuideArticle } from './ShiplapGuideArticle';
import { SHIPLAP_FAQS, SHIPLAP_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate shiplap boards for walls with optional openings, waste, and cost. Educational estimate only.',
  asideAriaLabel: 'Interactive Shiplap Calculator',
  tocItems: SHIPLAP_TOC,
  GuideArticle: ShiplapGuideArticle,
  faqs: SHIPLAP_FAQS,
  countryRules: null,
};

import type { ToolPageDetail } from '@/tools/page-detail';
import { ShockIndexGuideArticle } from './ShockIndexGuideArticle';
import { SHOCK_INDEX_FAQS, SHOCK_INDEX_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate Shock Index, Modified Shock Index, and optional age-adjusted SI from vital signs.',
  asideAriaLabel: 'Interactive Shock Index calculator',
  tocItems: SHOCK_INDEX_TOC_ITEMS,
  GuideArticle: ShockIndexGuideArticle,
  faqs: SHOCK_INDEX_FAQS,
  countryRules: null,
};

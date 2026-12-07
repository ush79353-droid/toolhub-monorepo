import type { ToolPageDetail } from '@/tools/page-detail';
import { PoolShockGuideArticle } from './PoolShockGuideArticle';
import { POOL_SHOCK_FAQS, POOL_SHOCK_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate theoretical pool shock dosage from volume, free/total chlorine, and product strength—with clear safety caveats that calculator results are not universal treatment instructions.',
  asideAriaLabel: 'Interactive Pool Shock Calculator',
  tocItems: POOL_SHOCK_TOC_ITEMS,
  GuideArticle: PoolShockGuideArticle,
  faqs: POOL_SHOCK_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


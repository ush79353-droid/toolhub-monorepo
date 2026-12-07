import type { ToolPageDetail } from '@/tools/page-detail';
import { PoolSaltGuideArticle } from './PoolSaltGuideArticle';
import { POOL_SALT_FAQS, POOL_SALT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate how much pool salt to add from volume and current vs desired salinity—with bag estimates, dilution guidance when levels are high, and manufacturer-range caveats.',
  asideAriaLabel: 'Interactive Pool Salt Calculator',
  tocItems: POOL_SALT_TOC_ITEMS,
  GuideArticle: PoolSaltGuideArticle,
  faqs: POOL_SALT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


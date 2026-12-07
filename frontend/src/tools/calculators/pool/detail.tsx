import type { ToolPageDetail } from '@/tools/page-detail';
import { PoolGuideArticle } from './PoolGuideArticle';
import { POOL_FAQS, POOL_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate rectangular or oval pool fill volume in litres from length, width, and two depths.',
  asideAriaLabel: 'Interactive Pool Calculator',
  tocItems: POOL_TOC,
  GuideArticle: PoolGuideArticle,
  faqs: POOL_FAQS,
  countryRules: null,
};

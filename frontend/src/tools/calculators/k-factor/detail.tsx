import type { ToolPageDetail } from '@/tools/page-detail';
import { KFactorGuideArticle } from './KFactorGuideArticle';
import { K_FACTOR_FAQS, K_FACTOR_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Solve sheet-metal bend K-factor, bend allowance, and neutral-axis location. Educational estimate only.',
  asideAriaLabel: 'Interactive K-Factor Calculator',
  tocItems: K_FACTOR_TOC,
  GuideArticle: KFactorGuideArticle,
  faqs: K_FACTOR_FAQS,
  countryRules: null,
};

import type { ToolPageDetail } from '@/tools/page-detail';
import { CementGuideArticle } from './CementGuideArticle';
import { CEMENT_FAQS, CEMENT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate cement bags, sand, gravel, water, and PKR cost from wet volume and mix ratio.',
  asideAriaLabel: 'Interactive Cement Calculator',
  tocItems: CEMENT_TOC,
  GuideArticle: CementGuideArticle,
  faqs: CEMENT_FAQS,
  countryRules: null,
};

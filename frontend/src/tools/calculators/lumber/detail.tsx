import type { ToolPageDetail } from '@/tools/page-detail';
import { LumberGuideArticle } from './LumberGuideArticle';
import { LUMBER_FAQS, LUMBER_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate total lumber volume and length from piece size and count.',
  asideAriaLabel: 'Interactive Lumber Calculator',
  tocItems: LUMBER_TOC,
  GuideArticle: LumberGuideArticle,
  faqs: LUMBER_FAQS,
  countryRules: null,
};

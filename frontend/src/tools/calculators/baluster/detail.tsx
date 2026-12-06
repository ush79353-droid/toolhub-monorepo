import type { ToolPageDetail } from '@/tools/page-detail';
import { BalusterGuideArticle } from './BalusterGuideArticle';
import { BALUSTER_FAQS, BALUSTER_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate how many balusters a railing needs from length, posts, widths, and spacing. Educational DIY worksheet.',
  asideAriaLabel: 'Interactive Baluster Calculator',
  tocItems: BALUSTER_TOC,
  GuideArticle: BalusterGuideArticle,
  faqs: BALUSTER_FAQS,
  countryRules: null,
};

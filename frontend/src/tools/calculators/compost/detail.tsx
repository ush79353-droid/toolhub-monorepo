import type { ToolPageDetail } from '@/tools/page-detail';
import { CompostGuideArticle } from './CompostGuideArticle';
import { COMPOST_FAQS, COMPOST_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate compost volume, PKR cost, and bag weight for gardens and lawns.',
  asideAriaLabel: 'Interactive Compost Calculator',
  tocItems: COMPOST_TOC,
  GuideArticle: CompostGuideArticle,
  faqs: COMPOST_FAQS,
  countryRules: null,
};

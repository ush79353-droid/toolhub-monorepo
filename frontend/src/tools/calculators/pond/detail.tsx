import type { ToolPageDetail } from '@/tools/page-detail';
import { PondGuideArticle } from './PondGuideArticle';
import { POND_FAQS, POND_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate pond volume in litres and liner dimensions with overlap for rectangle, circle, or oval ponds.',
  asideAriaLabel: 'Interactive Pond Calculator',
  tocItems: POND_TOC,
  GuideArticle: PondGuideArticle,
  faqs: POND_FAQS,
  countryRules: null,
};

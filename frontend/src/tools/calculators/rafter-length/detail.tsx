import type { ToolPageDetail } from '@/tools/page-detail';
import { RafterLengthGuideArticle } from './RafterLengthGuideArticle';
import { RAFTER_LENGTH_FAQS, RAFTER_LENGTH_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate rafter length from rise or pitch, and estimate roof truss count from on-center spacing.',
  asideAriaLabel: 'Interactive Rafter Length Calculator',
  tocItems: RAFTER_LENGTH_TOC,
  GuideArticle: RafterLengthGuideArticle,
  faqs: RAFTER_LENGTH_FAQS,
  countryRules: null,
};

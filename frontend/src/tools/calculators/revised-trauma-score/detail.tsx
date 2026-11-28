import type { ToolPageDetail } from '@/tools/page-detail';
import { RevisedTraumaScoreGuideArticle } from './RevisedTraumaScoreGuideArticle';
import { RTS_FAQS, RTS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute the Champion weighted Revised Trauma Score from GCS, SBP, and respiratory-rate coded bands.',
  asideAriaLabel: 'Interactive Revised Trauma Score calculator',
  tocItems: RTS_TOC_ITEMS,
  GuideArticle: RevisedTraumaScoreGuideArticle,
  faqs: RTS_FAQS,
  countryRules: null,
};

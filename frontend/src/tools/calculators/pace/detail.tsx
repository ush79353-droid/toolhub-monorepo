import type { ToolPageDetail } from '@/tools/page-detail';
import { PaceGuideArticle } from './PaceGuideArticle';
import { PACE_FAQS, PACE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert race time to pace and speed, then estimate another distance with Riegel’s formula. Educational comparison bands included.',
  asideAriaLabel: 'Interactive Pace Calculator',
  tocItems: PACE_TOC_ITEMS,
  GuideArticle: PaceGuideArticle,
  faqs: PACE_FAQS,
  countryRules: null,
};

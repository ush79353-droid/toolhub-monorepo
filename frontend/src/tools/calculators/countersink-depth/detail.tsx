import type { ToolPageDetail } from '@/tools/page-detail';
import { CountersinkDepthGuideArticle } from './CountersinkDepthGuideArticle';
import { COUNTERSINK_DEPTH_FAQS, COUNTERSINK_DEPTH_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Solve countersink cone depth, diameter, or included angle.',
  asideAriaLabel: 'Interactive Countersink Depth Calculator',
  tocItems: COUNTERSINK_DEPTH_TOC,
  GuideArticle: CountersinkDepthGuideArticle,
  faqs: COUNTERSINK_DEPTH_FAQS,
  countryRules: null,
};

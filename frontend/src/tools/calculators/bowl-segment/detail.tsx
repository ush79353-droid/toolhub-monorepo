import type { ToolPageDetail } from '@/tools/page-detail';
import { BowlSegmentGuideArticle } from './BowlSegmentGuideArticle';
import { BOWL_SEGMENT_FAQS, BOWL_SEGMENT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Size segmented-bowl staves: cutting angle, inner/outer lengths, and thickness.',
  asideAriaLabel: 'Interactive Bowl Segment Calculator',
  tocItems: BOWL_SEGMENT_TOC,
  GuideArticle: BowlSegmentGuideArticle,
  faqs: BOWL_SEGMENT_FAQS,
  countryRules: null,
};

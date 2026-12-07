import type { ToolPageDetail } from '@/tools/page-detail';
import { RollingOffsetGuideArticle } from './RollingOffsetGuideArticle';
import { ROLLING_OFFSET_FAQS, ROLLING_OFFSET_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate pipe rolling offset true length, travel, and run for common fitting bends. Educational geometry only.',
  asideAriaLabel: 'Interactive Rolling Offset Calculator',
  tocItems: ROLLING_OFFSET_TOC,
  GuideArticle: RollingOffsetGuideArticle,
  faqs: ROLLING_OFFSET_FAQS,
  countryRules: null,
};

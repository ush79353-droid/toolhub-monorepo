import type { ToolPageDetail } from '@/tools/page-detail';
import { LitersPerMinuteGuideArticle } from './LitersPerMinuteGuideArticle';
import { LITERS_PER_MINUTE_FAQS, LITERS_PER_MINUTE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert volume and time—or pipe area and velocity—into liters per minute.',
  asideAriaLabel: 'Interactive Liters Per Minute Calculator',
  tocItems: LITERS_PER_MINUTE_TOC,
  GuideArticle: LitersPerMinuteGuideArticle,
  faqs: LITERS_PER_MINUTE_FAQS,
  countryRules: null,
};

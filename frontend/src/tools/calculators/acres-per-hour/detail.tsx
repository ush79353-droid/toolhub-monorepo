import type { ToolPageDetail } from '@/tools/page-detail';
import { AcresPerHourGuideArticle } from './AcresPerHourGuideArticle';
import { ACRES_PER_HOUR_FAQS, ACRES_PER_HOUR_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate field coverage from implement width and speed, then finish time for a plot.',
  asideAriaLabel: 'Interactive Acres Per Hour Calculator',
  tocItems: ACRES_PER_HOUR_TOC,
  GuideArticle: AcresPerHourGuideArticle,
  faqs: ACRES_PER_HOUR_FAQS,
  countryRules: null,
};

import type { ToolPageDetail } from '@/tools/page-detail';
import { HeadCircumferencePercentileGuideArticle } from './HeadCircumferencePercentileGuideArticle';
import {
  HEAD_CIRCUMFERENCE_PERCENTILE_FAQS,
  HEAD_CIRCUMFERENCE_PERCENTILE_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'WHO/CDC head-circumference-for-age percentiles for children birth to 5 years. Educational only — not a diagnosis.',
  asideAriaLabel: 'Interactive Head Circumference Percentile Calculator',
  tocItems: HEAD_CIRCUMFERENCE_PERCENTILE_TOC_ITEMS,
  GuideArticle: HeadCircumferencePercentileGuideArticle,
  faqs: HEAD_CIRCUMFERENCE_PERCENTILE_FAQS,
  countryRules: null,
};
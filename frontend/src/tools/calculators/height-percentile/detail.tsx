import type { ToolPageDetail } from '@/tools/page-detail';
import { HeightPercentileGuideArticle } from './HeightPercentileGuideArticle';
import {
  HEIGHT_PERCENTILE_FAQS,
  HEIGHT_PERCENTILE_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'WHO length/height-for-age percentiles for children birth to 5 years. Educational only — not a diagnosis.',
  asideAriaLabel: 'Interactive Height Percentile Calculator',
  tocItems: HEIGHT_PERCENTILE_TOC_ITEMS,
  GuideArticle: HeightPercentileGuideArticle,
  faqs: HEIGHT_PERCENTILE_FAQS,
  countryRules: null,
};
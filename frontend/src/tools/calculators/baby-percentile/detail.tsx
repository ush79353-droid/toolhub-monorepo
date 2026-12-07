import type { ToolPageDetail } from '@/tools/page-detail';
import { BabyPercentileGuideArticle } from './BabyPercentileGuideArticle';
import {
  BABY_PERCENTILE_FAQS,
  BABY_PERCENTILE_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'WHO weight-, length/height-, and head-circumference-for-age percentiles for infants 0–24 months. Enter only the measurements you have. Educational only — not a diagnosis.',
  asideAriaLabel: 'Interactive Baby Percentile Calculator',
  tocItems: BABY_PERCENTILE_TOC_ITEMS,
  GuideArticle: BabyPercentileGuideArticle,
  faqs: BABY_PERCENTILE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

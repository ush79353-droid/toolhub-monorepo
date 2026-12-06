import type { ToolPageDetail } from '@/tools/page-detail';
import { TargetHeartRateGuideArticle } from './TargetHeartRateGuideArticle';
import { THR_FAQS, THR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate Karvonen target heart rate from age, resting rate, and exercise intensity. Educational only — not exercise clearance.',
  asideAriaLabel: 'Interactive Target Heart Rate Calculator',
  tocItems: THR_TOC_ITEMS,
  GuideArticle: TargetHeartRateGuideArticle,
  faqs: THR_FAQS,
  countryRules: null,
};

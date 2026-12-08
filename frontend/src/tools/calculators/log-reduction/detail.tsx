import type { ToolPageDetail } from '@/tools/page-detail';
import { LogReductionGuideArticle } from './LogReductionGuideArticle';
import { LOG_REDUCTION_FAQS, LOG_REDUCTION_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate log₁₀ and percentage CFU reduction for disinfection math.',
  asideAriaLabel: 'Interactive Log Reduction Calculator',
  tocItems: LOG_REDUCTION_TOC,
  GuideArticle: LogReductionGuideArticle,
  faqs: LOG_REDUCTION_FAQS,
  countryRules: null,
};

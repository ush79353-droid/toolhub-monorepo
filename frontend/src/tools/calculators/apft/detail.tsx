import type { ToolPageDetail } from '@/tools/page-detail';
import { ApftGuideArticle } from './ApftGuideArticle';
import { APFT_FAQS, APFT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Score the legacy Army APFT (push-ups, sit-ups, 2-mile run) from DA Form 705 age and sex tables. Educational only — replaced by ACFT and AFT.',
  asideAriaLabel: 'Interactive APFT Calculator',
  tocItems: [...APFT_TOC_ITEMS],
  GuideArticle: ApftGuideArticle,
  faqs: [...APFT_FAQS],
  countryRules: null,
};
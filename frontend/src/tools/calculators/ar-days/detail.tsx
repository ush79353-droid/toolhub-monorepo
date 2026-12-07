import type { ToolPageDetail } from '@/tools/page-detail';
import { ARDaysGuideArticle } from './ARDaysGuideArticle';
import { AR_DAYS_FAQS, AR_DAYS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate accounts receivable days (days sales outstanding) from receivables and net credit sales. Optionally use an average beginning and ending balance.',
  asideAriaLabel: 'Interactive A/R days calculator',
  tocItems: AR_DAYS_TOC_ITEMS,
  GuideArticle: ARDaysGuideArticle,
  faqs: AR_DAYS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


import type { ToolPageDetail } from '@/tools/page-detail';
import { DecimalTimeGuideArticle } from './DecimalTimeGuideArticle';
import { DTC_FAQS, DTC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert hours, minutes, and seconds into decimal time with this free online converter.',
  asideAriaLabel: 'Interactive Decimal Time Converter',
  tocItems: DTC_TOC_ITEMS,
  GuideArticle: DecimalTimeGuideArticle,
  faqs: DTC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


import type { ToolPageDetail } from '@/tools/page-detail';
import { DateToDateGuideArticle } from './DateToDateGuideArticle';
import { DTD_FAQS, DTD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate the exact time between two dates in years, months, weeks, and days with our free online date-to-date calculator.',
  asideAriaLabel: 'Interactive Date To Date Calculator',
  tocItems: DTD_TOC_ITEMS,
  GuideArticle: DateToDateGuideArticle,
  faqs: DTD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


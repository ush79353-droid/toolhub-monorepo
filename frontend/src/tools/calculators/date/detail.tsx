import type { ToolPageDetail } from '@/tools/page-detail';
import { DateGuideArticle } from './DateGuideArticle';
import { DATE_FAQS, DATE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate the number of days between two dates or add and subtract days, weeks, months, and years from any date.',
  asideAriaLabel: 'Interactive Date Calculator',
  tocItems: DATE_TOC_ITEMS,
  GuideArticle: DateGuideArticle,
  faqs: DATE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


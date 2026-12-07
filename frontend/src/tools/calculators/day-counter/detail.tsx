import type { ToolPageDetail } from '@/tools/page-detail';
import { DayCounterGuideArticle } from './DayCounterGuideArticle';
import { DC_FAQS, DC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate the number of days between two dates. Find elapsed days, working days, and custom date durations instantly with this free online day counter.',
  asideAriaLabel: 'Interactive Day Counter',
  tocItems: DC_TOC_ITEMS,
  GuideArticle: DayCounterGuideArticle,
  faqs: DC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


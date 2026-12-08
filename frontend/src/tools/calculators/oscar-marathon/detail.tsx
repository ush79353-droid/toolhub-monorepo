import type { ToolPageDetail } from '@/tools/page-detail';
import { OscarMarathonGuideArticle } from './OscarMarathonGuideArticle';
import { OSCAR_MARATHON_FAQS, OSCAR_MARATHON_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Plan an Oscar-winning film marathon — select winners, add breaks and meals, and generate a day-by-day schedule from curated theatrical runtimes.',
  asideAriaLabel: 'Interactive Oscar Marathon Calculator',
  tocItems: OSCAR_MARATHON_TOC_ITEMS,
  GuideArticle: OscarMarathonGuideArticle,
  faqs: OSCAR_MARATHON_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

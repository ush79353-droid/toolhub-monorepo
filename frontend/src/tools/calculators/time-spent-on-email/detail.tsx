import type { ToolPageDetail } from '@/tools/page-detail';
import { TimeSpentOnEmailGuideArticle } from './TimeSpentOnEmailGuideArticle';
import {
  TIME_SPENT_ON_EMAIL_FAQS,
  TIME_SPENT_ON_EMAIL_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate daily, weekly, annual, and career time spent reading, writing, and checking email—plus workday share, potential savings, optional time-value (No FX), and habit scenarios.',
  asideAriaLabel: 'Interactive Time Spent on Email Calculator',
  tocItems: TIME_SPENT_ON_EMAIL_TOC_ITEMS,
  GuideArticle: TimeSpentOnEmailGuideArticle,
  faqs: TIME_SPENT_ON_EMAIL_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


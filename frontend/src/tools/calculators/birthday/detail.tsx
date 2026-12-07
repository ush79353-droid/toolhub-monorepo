import type { ToolPageDetail } from '@/tools/page-detail';
import { BirthdayGuideArticle } from './BirthdayGuideArticle';
import { BD_FAQS, BD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate your exact age, discover how long until your next birthday, and find your age in years, months, weeks, days, hours, and minutes.',
  asideAriaLabel: 'Interactive Birthday Calculator',
  tocItems: BD_TOC_ITEMS,
  GuideArticle: BirthdayGuideArticle,
  faqs: BD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


import type { ToolPageDetail } from '@/tools/page-detail';
import { HowManyDaysAliveGuideArticle } from './HowManyDaysAliveGuideArticle';
import { HMDA_FAQS, HMDA_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find out exactly how many calendar days you have been alive—enter your birth date and any calculation date.',
  asideAriaLabel: 'Interactive How Many Days Have I Been Alive Calculator',
  tocItems: HMDA_TOC_ITEMS,
  GuideArticle: HowManyDaysAliveGuideArticle,
  faqs: HMDA_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


import type { ToolPageDetail } from '@/tools/page-detail';
import { NEW_YEAR_FAQS, NEW_YEAR_TOC_ITEMS } from './content';
import { NewYearCountdownGuideArticle } from './NewYearCountdownGuideArticle';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Our New Year countdown calculator tells you exactly how much time remains before the next New Year arrives. The countdown displays the remaining days, hours, minutes, and seconds until the celebration begins—using your local time and the next January 1 at midnight.',
  asideAriaLabel: 'Interactive New Year Countdown Calculator',
  tocItems: NEW_YEAR_TOC_ITEMS,
  GuideArticle: NewYearCountdownGuideArticle,
  faqs: NEW_YEAR_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


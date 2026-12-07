import type { ToolPageDetail } from '@/tools/page-detail';
import { AnniversaryGuideArticle } from './AnniversaryGuideArticle';
import { ANN_FAQS, ANN_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate how long you have been celebrating an anniversary, discover your next anniversary date, and find days remaining until your next milestone.',
  asideAriaLabel: 'Interactive Anniversary Calculator',
  tocItems: ANN_TOC_ITEMS,
  GuideArticle: AnniversaryGuideArticle,
  faqs: ANN_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


import type { ToolPageDetail } from '@/tools/page-detail';
import { ExpertVsFresherGuideArticle } from './ExpertVsFresherGuideArticle';
import { EVF_FAQS, EVF_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compare total wages, hiring fees, and fresher training spend over a chosen tenure—with a cumulative month-by-month chart.',
  asideAriaLabel:
    'Interactive Cost of Hiring an Expert vs. Hiring a Fresher Calculator',
  tocItems: EVF_TOC_ITEMS,
  GuideArticle: ExpertVsFresherGuideArticle,
  faqs: EVF_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


import type { ToolPageDetail } from '@/tools/page-detail';
import { BackToSchoolGuideArticle } from './BackToSchoolGuideArticle';
import { BACK_TO_SCHOOL_FAQS, BACK_TO_SCHOOL_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Plan back-to-school shopping by category, compare spending with your budget, track discounts, and estimate weekly savings before school starts.',
  asideAriaLabel: 'Interactive Back to School Calculator',
  tocItems: BACK_TO_SCHOOL_TOC_ITEMS,
  GuideArticle: BackToSchoolGuideArticle,
  faqs: BACK_TO_SCHOOL_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


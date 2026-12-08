import type { ToolPageDetail } from '@/tools/page-detail';
import { HighSchoolGpaGuideArticle } from './HighSchoolGpaGuideArticle';
import { HS_GPA_FAQS, HS_GPA_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate unweighted or weighted high school GPA from course grades, credits, and Honors/AP/IB types — confirm your school’s official scale and bonuses.',
  asideAriaLabel: 'Interactive High School GPA Calculator',
  tocItems: HS_GPA_TOC_ITEMS,
  GuideArticle: HighSchoolGpaGuideArticle,
  faqs: HS_GPA_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

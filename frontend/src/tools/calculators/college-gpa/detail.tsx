import type { ToolPageDetail } from '@/tools/page-detail';
import { CollegeGpaGuideArticle } from './CollegeGpaGuideArticle';
import { COLLEGE_GPA_FAQS, COLLEGE_GPA_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate credit-weighted semester or cumulative college GPA with configurable 4.0 / 4.3 / 5.0 / percentage maps — confirm your school’s official scale.',
  asideAriaLabel: 'Interactive College GPA Calculator',
  tocItems: COLLEGE_GPA_TOC_ITEMS,
  GuideArticle: CollegeGpaGuideArticle,
  faqs: COLLEGE_GPA_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

import type { ToolPageDetail } from '@/tools/page-detail';
import { GradeGuideArticle } from './GradeGuideArticle';
import { GRADE_FAQS, GRADE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate percentages, weighted assessments, letter grades, grade points, and required target scores — confirm your school’s official scale.',
  asideAriaLabel: 'Interactive Grade Calculator',
  tocItems: GRADE_TOC_ITEMS,
  GuideArticle: GradeGuideArticle,
  faqs: GRADE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

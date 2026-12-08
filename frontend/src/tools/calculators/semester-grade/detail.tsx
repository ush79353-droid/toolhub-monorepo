import type { ToolPageDetail } from '@/tools/page-detail';
import { SemesterGradeGuideArticle } from './SemesterGradeGuideArticle';
import { SEMESTER_FAQS, SEMESTER_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate a weighted semester grade from first quarter, second quarter, and final exam — or estimate the final score you need for a target.',
  asideAriaLabel: 'Interactive Semester Grade Calculator',
  tocItems: SEMESTER_TOC_ITEMS,
  GuideArticle: SemesterGradeGuideArticle,
  faqs: SEMESTER_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

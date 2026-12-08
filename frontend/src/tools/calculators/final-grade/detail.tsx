import type { ToolPageDetail } from '@/tools/page-detail';
import { FinalGradeGuideArticle } from './FinalGradeGuideArticle';
import { FINAL_GRADE_FAQS, FINAL_GRADE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate final course grades, required exam scores, weighted assignments, and points-based percentages — confirm weights and letter cutoffs with your syllabus.',
  asideAriaLabel: 'Interactive Final Grade Calculator',
  tocItems: FINAL_GRADE_TOC_ITEMS,
  GuideArticle: FinalGradeGuideArticle,
  faqs: FINAL_GRADE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

import type { ToolPageDetail } from '@/tools/page-detail';
import { TestGradeGuideArticle } from './TestGradeGuideArticle';
import { TEST_GRADE_FAQS, TEST_GRADE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate test percentage and letter grade from total points and number wrong — with a configurable grading scale.',
  asideAriaLabel: 'Interactive Test Grade Calculator',
  tocItems: TEST_GRADE_TOC_ITEMS,
  GuideArticle: TestGradeGuideArticle,
  faqs: TEST_GRADE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

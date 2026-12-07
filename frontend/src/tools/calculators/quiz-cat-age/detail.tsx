import type { ToolPageDetail } from '@/tools/page-detail';
import { QuizCatAgeGuideArticle } from './QuizCatAgeGuideArticle';
import { QUIZ_CAT_AGE_FAQS, QUIZ_CAT_AGE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Test cat age stages, human-year comparisons, senior needs, and play habits.',
  asideAriaLabel: 'Interactive Quiz: Cat Age Calculator',
  tocItems: QUIZ_CAT_AGE_TOC,
  GuideArticle: QuizCatAgeGuideArticle,
  faqs: QUIZ_CAT_AGE_FAQS,
  countryRules: null,
};

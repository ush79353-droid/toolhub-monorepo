import type { ToolPageDetail } from '@/tools/page-detail';
import { PipeWeightQuizGuideArticle } from './PipeWeightQuizGuideArticle';
import { PIPE_WEIGHT_QUIZ_FAQS, PIPE_WEIGHT_QUIZ_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Seven-question quiz on pipe weight, wall thickness, and linear density.',
  asideAriaLabel: 'Interactive Pipe Weight Quiz',
  tocItems: PIPE_WEIGHT_QUIZ_TOC,
  GuideArticle: PipeWeightQuizGuideArticle,
  faqs: PIPE_WEIGHT_QUIZ_FAQS,
  countryRules: null,
};

import type { ToolPageDetail } from '@/tools/page-detail';
import { BeamLoadQuizGuideArticle } from './BeamLoadQuizGuideArticle';
import { BEAM_LOAD_QUIZ_FAQS, BEAM_LOAD_QUIZ_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Take the Beam Balance Challenge: five questions on spans, supports, and point loads.',
  asideAriaLabel: 'Interactive Beam Load Quiz',
  tocItems: BEAM_LOAD_QUIZ_TOC,
  GuideArticle: BeamLoadQuizGuideArticle,
  faqs: BEAM_LOAD_QUIZ_FAQS,
  countryRules: null,
};

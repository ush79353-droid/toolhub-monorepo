import type { ToolPageDetail } from '@/tools/page-detail';
import { QuizStoneGuideArticle } from './QuizStoneGuideArticle';
import { QUIZ_STONE_FAQS, QUIZ_STONE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Test building-stone basics: crushing strength, volume, toughness, fire resistance, and hardness.',
  asideAriaLabel: 'Interactive Quiz: Stone Calculator',
  tocItems: QUIZ_STONE_TOC,
  GuideArticle: QuizStoneGuideArticle,
  faqs: QUIZ_STONE_FAQS,
  countryRules: null,
};

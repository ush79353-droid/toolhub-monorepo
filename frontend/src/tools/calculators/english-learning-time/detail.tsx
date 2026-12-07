import type { ToolPageDetail } from '@/tools/page-detail';
import { EnglishLearningTimeGuideArticle } from './EnglishLearningTimeGuideArticle';
import {
  ENGLISH_LEARNING_TIME_FAQS,
  ENGLISH_LEARNING_TIME_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Plan CEFR English study from A1 to C2 with weekly lesson hours, illustrative learning-hour profiles, personalized timelines, intensity comparisons, and approximate completion dates.',
  asideAriaLabel: 'Interactive English Learning Time Calculator',
  tocItems: ENGLISH_LEARNING_TIME_TOC_ITEMS,
  GuideArticle: EnglishLearningTimeGuideArticle,
  faqs: ENGLISH_LEARNING_TIME_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


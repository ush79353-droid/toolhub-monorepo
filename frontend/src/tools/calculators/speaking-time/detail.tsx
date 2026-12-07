import type { ToolPageDetail } from '@/tools/page-detail';
import { SpeakingTimeGuideArticle } from './SpeakingTimeGuideArticle';
import { SPEAKING_TIME_FAQS, SPEAKING_TIME_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate how long your speech, presentation, or script will take to deliver, or calculate how many words fit into your available speaking time.',
  asideAriaLabel: 'Interactive Speaking Time Calculator',
  tocItems: SPEAKING_TIME_TOC_ITEMS,
  GuideArticle: SpeakingTimeGuideArticle,
  faqs: SPEAKING_TIME_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


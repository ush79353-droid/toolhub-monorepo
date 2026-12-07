import type { ToolPageDetail } from '@/tools/page-detail';
import { WordsPerMinuteGuideArticle } from './WordsPerMinuteGuideArticle';
import { WPM_FAQS, WPM_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate reading speed, speaking speed, speech duration, and reading time from your word count.',
  asideAriaLabel: 'Interactive Words per Minute Calculator',
  tocItems: WPM_TOC_ITEMS,
  GuideArticle: WordsPerMinuteGuideArticle,
  faqs: WPM_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


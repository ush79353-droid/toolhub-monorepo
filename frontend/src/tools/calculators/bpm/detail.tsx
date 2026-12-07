import type { ToolPageDetail } from '@/tools/page-detail';
import { BpmGuideArticle } from './BpmGuideArticle';
import { BPM_FAQS, BPM_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find tempo by tapping or counting beats, then convert BPM into beat, bar, and note durations for common time signatures.',
  asideAriaLabel: 'Interactive BPM Calculator',
  tocItems: BPM_TOC_ITEMS,
  GuideArticle: BpmGuideArticle,
  faqs: BPM_FAQS,
  countryRules: null,
};

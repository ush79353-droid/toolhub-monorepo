import type { ToolPageDetail } from '@/tools/page-detail';
import { DelayReverbGuideArticle } from './DelayReverbGuideArticle';
import { DR_FAQS, DR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert BPM into note lengths, tempo-synced pre-delay, and reverb decay references for delay and reverb plugins.',
  asideAriaLabel: 'Interactive Delay and Reverb Calculator',
  tocItems: DR_TOC_ITEMS,
  GuideArticle: DelayReverbGuideArticle,
  faqs: DR_FAQS,
  countryRules: null,
};

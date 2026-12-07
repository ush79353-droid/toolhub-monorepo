import type { ToolPageDetail } from '@/tools/page-detail';
import { PlaybackSpeedGuideArticle } from './PlaybackSpeedGuideArticle';
import { PBS_FAQS, PBS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find how long audio or video takes at any playback speed—and how much time you save or add versus 1×.',
  asideAriaLabel: 'Interactive Playback Speed Calculator',
  tocItems: PBS_TOC_ITEMS,
  GuideArticle: PlaybackSpeedGuideArticle,
  faqs: PBS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


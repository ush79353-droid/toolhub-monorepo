import type { ToolPageDetail } from '@/tools/page-detail';
import { AudiobookSpeedGuideArticle } from './AudiobookSpeedGuideArticle';
import { ABS_FAQS, ABS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate audiobook listening time and time saved at different playback speeds.',
  asideAriaLabel: 'Interactive Audiobook Speed Calculator',
  tocItems: ABS_TOC_ITEMS,
  GuideArticle: AudiobookSpeedGuideArticle,
  faqs: ABS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


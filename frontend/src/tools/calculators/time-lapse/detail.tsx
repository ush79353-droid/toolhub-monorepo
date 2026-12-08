import type { ToolPageDetail } from '@/tools/page-detail';
import { TimeLapseGuideArticle } from './TimeLapseGuideArticle';
import { TL_FAQS, TL_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Plan a time-lapse: set clip length, recording time, FPS, and image size to get photo count, capture interval, and estimated memory.',
  asideAriaLabel: 'Interactive Time Lapse Calculator',
  tocItems: TL_TOC_ITEMS,
  GuideArticle: TimeLapseGuideArticle,
  faqs: TL_FAQS,
  countryRules: null,
};

import type { ToolPageDetail } from '@/tools/page-detail';
import { VideoFrameSizeGuideArticle } from './VideoFrameSizeGuideArticle';
import { VFR_FAQS, VFR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute uncompressed one-frame size from resolution and color depth, then total video size from FPS and duration — with decimal and binary units.',
  asideAriaLabel: 'Interactive Video Frame Size Calculator',
  tocItems: VFR_TOC_ITEMS,
  GuideArticle: VideoFrameSizeGuideArticle,
  faqs: VFR_FAQS,
  countryRules: null,
};

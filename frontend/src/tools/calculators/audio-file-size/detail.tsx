import type { ToolPageDetail } from '@/tools/page-detail';
import { AudioFileSizeGuideArticle } from './AudioFileSizeGuideArticle';
import { AFS_FAQS, AFS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate uncompressed PCM audio file size and bit rate from bit depth, sample rate, duration, and channels—with decimal or binary storage units.',
  asideAriaLabel: 'Interactive Audio File Size Calculator',
  tocItems: AFS_TOC_ITEMS,
  GuideArticle: AudioFileSizeGuideArticle,
  faqs: AFS_FAQS,
  countryRules: null,
};

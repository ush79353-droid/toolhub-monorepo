import type { ToolPageDetail } from '@/tools/page-detail';
import { VideoFileSizeByFormatGuideArticle } from './VideoFileSizeByFormatGuideArticle';
import { VFS_FAQS, VFS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate video storage from codec/resolution profiles, duration, and frame rate — with decimal MB/GB and binary MiB/GiB, clearly labeled as estimates.',
  asideAriaLabel: 'Interactive Video File Size Calculator (by format)',
  tocItems: VFS_TOC_ITEMS,
  GuideArticle: VideoFileSizeByFormatGuideArticle,
  faqs: VFS_FAQS,
  countryRules: null,
};

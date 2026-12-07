import type { ToolPageDetail } from '@/tools/page-detail';
import { DownloadTimeGuideArticle } from './DownloadTimeGuideArticle';
import { DL_FAQS, DL_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate download time, required speed, or downloadable size from SI or IEC file sizes and bit/byte rates—with clear Mbps vs MB/s guidance.',
  asideAriaLabel: 'Interactive Download Time Calculator',
  tocItems: DL_TOC_ITEMS,
  GuideArticle: DownloadTimeGuideArticle,
  faqs: DL_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


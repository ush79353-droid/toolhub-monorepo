import type { ToolPageDetail } from '@/tools/page-detail';
import { BandwidthGuideArticle } from './BandwidthGuideArticle';
import { BW_FAQS, BW_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate download time, required speed, or transferred file size from SI decimal sizes and bit/byte bandwidth rates—with clear Mbps vs MB/s guidance.',
  asideAriaLabel: 'Interactive Bandwidth Calculator',
  tocItems: BW_TOC_ITEMS,
  GuideArticle: BandwidthGuideArticle,
  faqs: BW_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


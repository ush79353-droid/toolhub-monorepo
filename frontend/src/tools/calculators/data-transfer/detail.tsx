import type { ToolPageDetail } from '@/tools/page-detail';
import { DataTransferGuideArticle } from './DataTransferGuideArticle';
import { DT_FAQS, DT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate transfer time, speed, or data volume from SI or IEC sizes and bit/byte rates—with clear Mbps vs MB/s conversion.',
  asideAriaLabel: 'Interactive Data Transfer Calculator',
  tocItems: DT_TOC_ITEMS,
  GuideArticle: DataTransferGuideArticle,
  faqs: DT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


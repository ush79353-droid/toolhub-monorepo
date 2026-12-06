import type { ToolPageDetail } from '@/tools/page-detail';
import { DoorHeaderSizeGuideArticle } from './DoorHeaderSizeGuideArticle';
import { DOOR_HEADER_FAQS, DOOR_HEADER_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate door header span from a simple 4×N chart, or recommend a size for a rough opening. Estimate only.',
  asideAriaLabel: 'Interactive Door Header Size Calculator',
  tocItems: DOOR_HEADER_TOC,
  GuideArticle: DoorHeaderSizeGuideArticle,
  faqs: DOOR_HEADER_FAQS,
  countryRules: null,
};

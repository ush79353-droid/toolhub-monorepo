import type { ToolPageDetail } from '@/tools/page-detail';
import { StairCarpetGuideArticle } from './StairCarpetGuideArticle';
import { STAIR_CARPET_FAQS, STAIR_CARPET_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate stair carpet length, width, and area with optional nosing overhangs. Educational estimate only.',
  asideAriaLabel: 'Interactive Stair Carpet Calculator',
  tocItems: STAIR_CARPET_TOC,
  GuideArticle: StairCarpetGuideArticle,
  faqs: STAIR_CARPET_FAQS,
  countryRules: null,
};

import type { ToolPageDetail } from '@/tools/page-detail';
import { VinylSidingGuideArticle } from './VinylSidingGuideArticle';
import { VINYL_SIDING_FAQS, VINYL_SIDING_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate vinyl siding panels and trim lengths for a rectangular wall.',
  asideAriaLabel: 'Interactive Vinyl Siding Calculator',
  tocItems: VINYL_SIDING_TOC,
  GuideArticle: VinylSidingGuideArticle,
  faqs: VINYL_SIDING_FAQS,
  countryRules: null,
};

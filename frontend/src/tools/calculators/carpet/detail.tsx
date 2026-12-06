import type { ToolPageDetail } from '@/tools/page-detail';
import { CarpetGuideArticle } from './CarpetGuideArticle';
import { CARPET_FAQS, CARPET_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate carpet area by shape and cost from a PKR price per area. Educational flooring worksheet.',
  asideAriaLabel: 'Interactive Carpet Calculator',
  tocItems: CARPET_TOC,
  GuideArticle: CarpetGuideArticle,
  faqs: CARPET_FAQS,
  countryRules: null,
};

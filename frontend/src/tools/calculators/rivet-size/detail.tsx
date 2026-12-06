import type { ToolPageDetail } from '@/tools/page-detail';
import { RivetSizeGuideArticle } from './RivetSizeGuideArticle';
import { RIVET_SIZE_FAQS, RIVET_SIZE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Choose rivet shank diameter and length from plate thickness and head type. Educational estimate only.',
  asideAriaLabel: 'Interactive Rivet Size Calculator',
  tocItems: RIVET_SIZE_TOC,
  GuideArticle: RivetSizeGuideArticle,
  faqs: RIVET_SIZE_FAQS,
  countryRules: null,
};

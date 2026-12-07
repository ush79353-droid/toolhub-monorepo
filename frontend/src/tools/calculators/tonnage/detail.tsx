import type { ToolPageDetail } from '@/tools/page-detail';
import { TonnageGuideArticle } from './TonnageGuideArticle';
import { TONNAGE_FAQS, TONNAGE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate aggregate tonnage from area, depth, and unit weight. Educational estimate only.',
  asideAriaLabel: 'Interactive Tonnage Calculator',
  tocItems: TONNAGE_TOC,
  GuideArticle: TonnageGuideArticle,
  faqs: TONNAGE_FAQS,
  countryRules: null,
};

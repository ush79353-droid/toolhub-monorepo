import type { ToolPageDetail } from '@/tools/page-detail';
import { JunctionBoxSizingGuideArticle } from './JunctionBoxSizingGuideArticle';
import { JUNCTION_BOX_FAQS, JUNCTION_BOX_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate minimum junction/pull box dimensions per NEC 2020 Art. 314.28. Educational estimate only.',
  asideAriaLabel: 'Interactive Junction Box Sizing Calculator',
  tocItems: JUNCTION_BOX_TOC,
  GuideArticle: JunctionBoxSizingGuideArticle,
  faqs: JUNCTION_BOX_FAQS,
  countryRules: null,
};

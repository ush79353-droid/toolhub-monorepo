import type { ToolPageDetail } from '@/tools/page-detail';
import { TreeSpacingGuideArticle } from './TreeSpacingGuideArticle';
import { TREE_SPACING_FAQS, TREE_SPACING_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate tree population from planting area size and species spacing.',
  asideAriaLabel: 'Interactive Tree Spacing Calculator',
  tocItems: TREE_SPACING_TOC,
  GuideArticle: TreeSpacingGuideArticle,
  faqs: TREE_SPACING_FAQS,
  countryRules: null,
};

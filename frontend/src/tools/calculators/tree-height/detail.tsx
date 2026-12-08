import type { ToolPageDetail } from '@/tools/page-detail';
import { TreeHeightGuideArticle } from './TreeHeightGuideArticle';
import { TREE_HEIGHT_FAQS, TREE_HEIGHT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate tree height with trigonometry or shadow measurement.',
  asideAriaLabel: 'Interactive Tree Height Calculator',
  tocItems: TREE_HEIGHT_TOC,
  GuideArticle: TreeHeightGuideArticle,
  faqs: TREE_HEIGHT_FAQS,
  countryRules: null,
};

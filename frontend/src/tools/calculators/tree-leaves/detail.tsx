import type { ToolPageDetail } from '@/tools/page-detail';
import { TreeLeavesGuideArticle } from './TreeLeavesGuideArticle';
import { TREE_LEAVES_FAQS, TREE_LEAVES_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate leaves on a tree, bags for cleanup, and leaves in a pile.',
  asideAriaLabel: 'Interactive Tree Leaves Calculator',
  tocItems: TREE_LEAVES_TOC,
  GuideArticle: TreeLeavesGuideArticle,
  faqs: TREE_LEAVES_FAQS,
  countryRules: null,
};

import type { ToolPageDetail } from '@/tools/page-detail';
import { TreeDiameterGuideArticle } from './TreeDiameterGuideArticle';
import { TREE_DIAMETER_FAQS, TREE_DIAMETER_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert tree circumference to diameter for single- and multi-stem trunks.',
  asideAriaLabel: 'Interactive Tree Diameter Calculator',
  tocItems: TREE_DIAMETER_TOC,
  GuideArticle: TreeDiameterGuideArticle,
  faqs: TREE_DIAMETER_FAQS,
  countryRules: null,
};

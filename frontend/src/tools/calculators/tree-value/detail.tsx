import type { ToolPageDetail } from '@/tools/page-detail';
import { TreeValueGuideArticle } from './TreeValueGuideArticle';
import { TREE_VALUE_FAQS, TREE_VALUE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate educational tree value from species, circumference, and height.',
  asideAriaLabel: 'Interactive Tree Value Calculator',
  tocItems: TREE_VALUE_TOC,
  GuideArticle: TreeValueGuideArticle,
  faqs: TREE_VALUE_FAQS,
  countryRules: null,
};

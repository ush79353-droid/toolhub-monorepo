import type { ToolPageDetail } from '@/tools/page-detail';
import { TreeAgeGuideArticle } from './TreeAgeGuideArticle';
import { TREE_AGE_FAQS, TREE_AGE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate tree age from breast-height circumference or diameter and species growth factor.',
  asideAriaLabel: 'Interactive Tree Age Calculator',
  tocItems: TREE_AGE_TOC,
  GuideArticle: TreeAgeGuideArticle,
  faqs: TREE_AGE_FAQS,
  countryRules: null,
};

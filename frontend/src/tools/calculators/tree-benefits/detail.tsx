import type { ToolPageDetail } from '@/tools/page-detail';
import { TreeBenefitsGuideArticle } from './TreeBenefitsGuideArticle';
import { TREE_BENEFITS_FAQS, TREE_BENEFITS_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate carbon, oxygen, and related benefits from trees by size, species group, count, and years.',
  asideAriaLabel: 'Interactive Tree Benefits Calculator',
  tocItems: TREE_BENEFITS_TOC,
  GuideArticle: TreeBenefitsGuideArticle,
  faqs: TREE_BENEFITS_FAQS,
  countryRules: null,
};

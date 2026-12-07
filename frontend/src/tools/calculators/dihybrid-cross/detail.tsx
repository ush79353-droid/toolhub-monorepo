import type { ToolPageDetail } from '@/tools/page-detail';
import { DihybridCrossGuideArticle } from './DihybridCrossGuideArticle';
import { DIHYBRID_CROSS_FAQS, DIHYBRID_CROSS_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Two-gene Punnett square with genotype and phenotype percentages.',
  asideAriaLabel: 'Interactive Dihybrid Cross Punnett Square Calculator',
  tocItems: DIHYBRID_CROSS_TOC,
  GuideArticle: DihybridCrossGuideArticle,
  faqs: DIHYBRID_CROSS_FAQS,
  countryRules: null,
};

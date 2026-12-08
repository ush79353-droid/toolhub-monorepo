import type { ToolPageDetail } from '@/tools/page-detail';
import { MutationRateGuideArticle } from './MutationRateGuideArticle';
import { MUTATION_RATE_FAQS, MUTATION_RATE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate mutation rate via phenotypic, genomic, or fluctuation methods.',
  asideAriaLabel: 'Interactive Mutation Rate Calculator',
  tocItems: MUTATION_RATE_TOC,
  GuideArticle: MutationRateGuideArticle,
  faqs: MUTATION_RATE_FAQS,
  countryRules: null,
};

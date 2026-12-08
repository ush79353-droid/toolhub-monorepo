import type { ToolPageDetail } from '@/tools/page-detail';
import { MutationFrequencyGuideArticle } from './MutationFrequencyGuideArticle';
import { MUTATION_FREQUENCY_FAQS, MUTATION_FREQUENCY_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate mutation frequency μ from observed mutants and culture size.',
  asideAriaLabel: 'Interactive Mutation Frequency Calculator',
  tocItems: MUTATION_FREQUENCY_TOC,
  GuideArticle: MutationFrequencyGuideArticle,
  faqs: MUTATION_FREQUENCY_FAQS,
  countryRules: null,
};

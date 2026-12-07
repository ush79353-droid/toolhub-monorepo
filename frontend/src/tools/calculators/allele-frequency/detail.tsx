import type { ToolPageDetail } from '@/tools/page-detail';
import { AlleleFrequencyGuideArticle } from './AlleleFrequencyGuideArticle';
import { ALLELE_FREQUENCY_FAQS, ALLELE_FREQUENCY_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate healthy and mutant allele frequencies from recessive disease prevalence under Hardy–Weinberg.',
  asideAriaLabel: 'Interactive Allele Frequency Calculator',
  tocItems: ALLELE_FREQUENCY_TOC,
  GuideArticle: AlleleFrequencyGuideArticle,
  faqs: ALLELE_FREQUENCY_FAQS,
  countryRules: null,
};

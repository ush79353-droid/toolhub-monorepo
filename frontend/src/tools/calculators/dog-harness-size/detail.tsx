import type { ToolPageDetail } from '@/tools/page-detail';
import { DogHarnessSizeGuideArticle } from './DogHarnessSizeGuideArticle';
import { DOG_HARNESS_FAQS, DOG_HARNESS_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Cross-check dog weight and chest girth against a harness sizing chart.',
  asideAriaLabel: 'Interactive Dog Harness Size Calculator',
  tocItems: DOG_HARNESS_TOC,
  GuideArticle: DogHarnessSizeGuideArticle,
  faqs: DOG_HARNESS_FAQS,
  countryRules: null,
};

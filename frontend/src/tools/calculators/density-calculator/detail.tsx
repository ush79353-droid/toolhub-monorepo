import type { ToolPageDetail } from '@/tools/page-detail';
import { DensityGuideArticle } from './DensityGuideArticle';
import { DENSITY_FAQS, DENSITY_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Provide any two values to calculate the third in the density equation ρ = m / V.',
  asideAriaLabel: 'Interactive Density Calculator',
  tocItems: DENSITY_TOC_ITEMS,
  GuideArticle: DensityGuideArticle,
  faqs: DENSITY_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

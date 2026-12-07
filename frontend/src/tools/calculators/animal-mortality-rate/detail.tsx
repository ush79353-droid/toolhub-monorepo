import type { ToolPageDetail } from '@/tools/page-detail';
import { AnimalMortalityRateGuideArticle } from './AnimalMortalityRateGuideArticle';
import { ANIMAL_MORTALITY_FAQS, ANIMAL_MORTALITY_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute herd mortality, cumulative mortality, and disease case fatality from farm stock records.',
  asideAriaLabel: 'Interactive Animal Mortality Rate Calculator',
  tocItems: ANIMAL_MORTALITY_TOC,
  GuideArticle: AnimalMortalityRateGuideArticle,
  faqs: ANIMAL_MORTALITY_FAQS,
  countryRules: null,
};

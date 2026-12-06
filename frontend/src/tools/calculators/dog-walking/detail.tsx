import type { ToolPageDetail } from '@/tools/page-detail';
import { DogWalkingBenefitsGuideArticle } from './DogWalkingBenefitsGuideArticle';
import { DOG_WALKING_FAQS, DOG_WALKING_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate calories burned from daily dog walks (and optional play) using Compendium MET values — plus an educational summary of physical and social benefits.',
  asideAriaLabel: 'Interactive Dog Walking Benefits Calculator',
  tocItems: DOG_WALKING_TOC,
  GuideArticle: DogWalkingBenefitsGuideArticle,
  faqs: DOG_WALKING_FAQS,
  countryRules: null,
};
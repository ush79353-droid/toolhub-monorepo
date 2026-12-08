import type { ToolPageDetail } from '@/tools/page-detail';
import { CostOfOwningADogGuideArticle } from './CostOfOwningADogGuideArticle';
import {
  COST_OF_OWNING_A_DOG_FAQS,
  COST_OF_OWNING_A_DOG_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate medical, food, grooming, and equipment costs for dog ownership in PKR.',
  asideAriaLabel: 'Interactive Cost of Owning a Dog Calculator',
  tocItems: COST_OF_OWNING_A_DOG_TOC,
  GuideArticle: CostOfOwningADogGuideArticle,
  faqs: COST_OF_OWNING_A_DOG_FAQS,
  countryRules: null,
};

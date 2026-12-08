import type { ToolPageDetail } from '@/tools/page-detail';
import { FishOilDosageForCatsGuideArticle } from './FishOilDosageForCatsGuideArticle';
import { FISH_OIL_CATS_FAQS, FISH_OIL_CATS_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate a teaching fish-oil omega-3 dose for cats from body weight.',
  asideAriaLabel: 'Interactive Fish Oil Dosage Calculator For Cats',
  tocItems: FISH_OIL_CATS_TOC,
  GuideArticle: FishOilDosageForCatsGuideArticle,
  faqs: FISH_OIL_CATS_FAQS,
  countryRules: null,
};

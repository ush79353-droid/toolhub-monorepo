import type { ToolPageDetail } from '@/tools/page-detail';
import { Omega3ForDogsGuideArticle } from './Omega3ForDogsGuideArticle';
import { OMEGA3_FOR_DOGS_FAQS, OMEGA3_FOR_DOGS_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate dog omega-3 dose from metabolic body weight and purpose.',
  asideAriaLabel: 'Interactive Omega-3 For Dogs Calculator',
  tocItems: OMEGA3_FOR_DOGS_TOC,
  GuideArticle: Omega3ForDogsGuideArticle,
  faqs: OMEGA3_FOR_DOGS_FAQS,
  countryRules: null,
};

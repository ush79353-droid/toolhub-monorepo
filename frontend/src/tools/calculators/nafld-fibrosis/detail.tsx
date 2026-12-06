import type { ToolPageDetail } from '@/tools/page-detail';
import { NafldFibrosisGuideArticle } from './NafldFibrosisGuideArticle';
import { NAFLD_FAQS, NAFLD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute the Angulo NAFLD Fibrosis Score from age, BMI, IFG/diabetes, AST/ALT, platelets, and albumin. Educational advanced-fibrosis risk index — not a diagnosis.',
  asideAriaLabel: 'Interactive NAFLD Fibrosis Score Calculator',
  tocItems: NAFLD_TOC_ITEMS,
  GuideArticle: NafldFibrosisGuideArticle,
  faqs: NAFLD_FAQS,
  countryRules: null,
};

import type { ToolPageDetail } from '@/tools/page-detail';
import { GammaFunctionGuideArticle } from './GammaFunctionGuideArticle';
import { GF_FAQS, GF_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Evaluate Γ(x) and Γ(a+bi) with Lanczos / reflection, poles handled, precision control, and graphs.',
  asideAriaLabel: 'Interactive Gamma Function Calculator',
  tocItems: GF_TOC_ITEMS,
  GuideArticle: GammaFunctionGuideArticle,
  faqs: GF_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

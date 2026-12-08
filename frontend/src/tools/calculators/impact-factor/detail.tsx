import type { ToolPageDetail } from '@/tools/page-detail';
import { ImpactFactorGuideArticle } from './ImpactFactorGuideArticle';
import {
  IMPACT_FACTOR_FAQS,
  IMPACT_FACTOR_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate a two-year journal impact factor from citations and eligible citable publication counts — educational only; official JIF follows Clarivate methodology.',
  asideAriaLabel: 'Interactive Impact Factor Calculator',
  tocItems: IMPACT_FACTOR_TOC_ITEMS,
  GuideArticle: ImpactFactorGuideArticle,
  faqs: IMPACT_FACTOR_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

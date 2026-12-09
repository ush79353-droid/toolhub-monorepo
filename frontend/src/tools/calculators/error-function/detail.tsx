import type { ToolPageDetail } from '@/tools/page-detail';
import { ErrorFunctionGuideArticle } from './ErrorFunctionGuideArticle';
import { EF_FAQS, EF_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute erf, erfc, erf⁻¹, and erfc⁻¹ with live graphs, steps, and an engine-generated table.',
  asideAriaLabel: 'Interactive Error Function Calculator',
  tocItems: EF_TOC_ITEMS,
  GuideArticle: ErrorFunctionGuideArticle,
  faqs: EF_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

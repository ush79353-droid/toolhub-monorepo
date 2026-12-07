import type { ToolPageDetail } from '@/tools/page-detail';
import { Covid19VaccineProductionGuideArticle } from './Covid19VaccineProductionGuideArticle';
import { COVID_VAX_PROD_FAQS, COVID_VAX_PROD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Archived COVID-19 vaccine production article — initial manufacturing phase complete; live calculations retired.',
  asideAriaLabel: 'COVID-19 vaccine production archival notice',
  tocItems: COVID_VAX_PROD_TOC_ITEMS,
  GuideArticle: Covid19VaccineProductionGuideArticle,
  faqs: COVID_VAX_PROD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


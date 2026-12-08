import type { ToolPageDetail } from '@/tools/page-detail';
import { Covid19WasteGuideArticle } from './Covid19WasteGuideArticle';
import { COVID_19_WASTE_FAQS, COVID_19_WASTE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Historical unavailable notice for the retired COVID-19 waste estimator — no invented PPE factors.',
  asideAriaLabel: 'COVID-19 Waste Calculator unavailable notice',
  tocItems: COVID_19_WASTE_TOC,
  GuideArticle: Covid19WasteGuideArticle,
  faqs: COVID_19_WASTE_FAQS,
  countryRules: null,
};

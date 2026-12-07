import type { ToolPageDetail } from '@/tools/page-detail';
import { Covid19MortalityRiskGuideArticle } from './Covid19MortalityRiskGuideArticle';
import { COVID_MORT_FAQS, COVID_MORT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Historical China CDC (Feb 2020) case-fatality proportions by age, sex, and comorbidity — not a current personal forecast.',
  asideAriaLabel: 'Interactive COVID-19 Mortality Risk explainer',
  tocItems: COVID_MORT_TOC_ITEMS,
  GuideArticle: Covid19MortalityRiskGuideArticle,
  faqs: COVID_MORT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


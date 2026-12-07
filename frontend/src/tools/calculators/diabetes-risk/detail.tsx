import type { ToolPageDetail } from '@/tools/page-detail';
import { DiabetesRiskGuideArticle } from './DiabetesRiskGuideArticle';
import { DIABETES_RISK_FAQS, DIABETES_RISK_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate 7.5-year diabetes risk with the Stern logistic model for its validated population indicators. Educational estimate — not an individual clinical prediction.',
  asideAriaLabel: 'Interactive Diabetes Risk Calculator',
  tocItems: DIABETES_RISK_TOC_ITEMS,
  GuideArticle: DiabetesRiskGuideArticle,
  faqs: DIABETES_RISK_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


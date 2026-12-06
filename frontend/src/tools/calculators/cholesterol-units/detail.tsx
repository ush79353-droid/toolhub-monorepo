import type { ToolPageDetail } from '@/tools/page-detail';
import { CholesterolUnitsGuideArticle } from './CholesterolUnitsGuideArticle';
import { CHOL_UNITS_FAQS, CHOL_UNITS_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert cholesterol and triglyceride lab values between mg/dL and mmol/L. Educational unit conversion — not a lipid diagnosis.',
  asideAriaLabel: 'Interactive Cholesterol Units Converter',
  tocItems: CHOL_UNITS_TOC,
  GuideArticle: CholesterolUnitsGuideArticle,
  faqs: CHOL_UNITS_FAQS,
  countryRules: null,
};

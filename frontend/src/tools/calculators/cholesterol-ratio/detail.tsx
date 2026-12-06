import type { ToolPageDetail } from '@/tools/page-detail';
import { CholesterolRatioGuideArticle } from './CholesterolRatioGuideArticle';
import { CHOL_RATIO_FAQS, CHOL_RATIO_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute TC/HDL, TG/HDL, and LDL/HDL from your lipid panel with mg/dL or mmol/L entry. Educational ratios — not a diagnosis.',
  asideAriaLabel: 'Interactive Cholesterol Ratio Calculator',
  tocItems: CHOL_RATIO_TOC,
  GuideArticle: CholesterolRatioGuideArticle,
  faqs: CHOL_RATIO_FAQS,
  countryRules: null,
};

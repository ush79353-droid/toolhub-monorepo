import type { ToolPageDetail } from '@/tools/page-detail';
import { LdlGuideArticle } from './LdlGuideArticle';
import { LDL_FAQS, LDL_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate LDL cholesterol from total cholesterol, HDL, and triglycerides with mg/dL or mmol/L entry. Friedewald and Martin/Hopkins — educational only.',
  asideAriaLabel: 'Interactive LDL Cholesterol Calculator',
  tocItems: LDL_TOC,
  GuideArticle: LdlGuideArticle,
  faqs: LDL_FAQS,
  countryRules: null,
};
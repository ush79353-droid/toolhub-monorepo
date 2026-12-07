import type { ToolPageDetail } from '@/tools/page-detail';
import { A1cHemoglobinGuideArticle } from './A1cHemoglobinGuideArticle';
import { A1C_HEMOGLOBIN_FAQS, A1C_HEMOGLOBIN_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert hemoglobin A1c (%) to estimated average glucose (eAG) with the ADAG equation, switch mg/dL or mmol/L, and see ADA educational category bands — not a diagnosis.',
  asideAriaLabel: 'Interactive A1c Calculator',
  tocItems: A1C_HEMOGLOBIN_TOC_ITEMS,
  GuideArticle: A1cHemoglobinGuideArticle,
  faqs: A1C_HEMOGLOBIN_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


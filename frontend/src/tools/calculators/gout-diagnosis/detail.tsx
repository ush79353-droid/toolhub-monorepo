import type { ToolPageDetail } from '@/tools/page-detail';
import { GoutDiagnosisGuideArticle } from './GoutDiagnosisGuideArticle';
import { GOUT_DIAGNOSIS_FAQS, GOUT_DIAGNOSIS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Sum the Janssens seven-item clinical gout score and see validation-cohort likelihood groups — educational only, not a diagnosis or treatment guide.',
  asideAriaLabel: 'Interactive Gout Diagnosis Calculator',
  tocItems: GOUT_DIAGNOSIS_TOC_ITEMS,
  GuideArticle: GoutDiagnosisGuideArticle,
  faqs: GOUT_DIAGNOSIS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

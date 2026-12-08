import type { ToolPageDetail } from '@/tools/page-detail';
import { ApChemScoreGuideArticle } from './ApChemScoreGuideArticle';
import { AP_CHEM_FAQS, AP_CHEM_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate an AP® Chemistry score from multiple-choice and seven free-response practice points using documented 50/50 weighting onto a 0–100 composite — not an official College Board report.',
  asideAriaLabel: 'Interactive AP® Chem Score Calculator',
  tocItems: AP_CHEM_TOC_ITEMS,
  GuideArticle: ApChemScoreGuideArticle,
  faqs: AP_CHEM_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

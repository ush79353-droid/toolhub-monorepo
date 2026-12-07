import type { ToolPageDetail } from '@/tools/page-detail';
import { DnaConcentrationGuideArticle } from './DnaConcentrationGuideArticle';
import { DNA_CONCENTRATION_FAQS, DNA_CONCENTRATION_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate nucleic acid concentration from A260 using standard conversion factors.',
  asideAriaLabel: 'Interactive DNA Concentration Calculator',
  tocItems: DNA_CONCENTRATION_TOC,
  GuideArticle: DnaConcentrationGuideArticle,
  faqs: DNA_CONCENTRATION_FAQS,
  countryRules: null,
};

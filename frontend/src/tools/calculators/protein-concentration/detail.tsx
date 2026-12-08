import type { ToolPageDetail } from '@/tools/page-detail';
import { ProteinConcentrationGuideArticle } from './ProteinConcentrationGuideArticle';
import {
  PROTEIN_CONCENTRATION_FAQS,
  PROTEIN_CONCENTRATION_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert A280 absorbance to protein concentration with Beer–Lambert.',
  asideAriaLabel: 'Interactive Protein Concentration Calculator',
  tocItems: PROTEIN_CONCENTRATION_TOC,
  GuideArticle: ProteinConcentrationGuideArticle,
  faqs: PROTEIN_CONCENTRATION_FAQS,
  countryRules: null,
};

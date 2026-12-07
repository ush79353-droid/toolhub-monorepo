import type { ToolPageDetail } from '@/tools/page-detail';
import { CellDilutionGuideArticle } from './CellDilutionGuideArticle';
import { CELL_DILUTION_FAQS, CELL_DILUTION_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Solve cell suspension dilutions with C₁×V₁=C₂×V₂ — enter any three values.',
  asideAriaLabel: 'Interactive Cell Dilution Calculator',
  tocItems: CELL_DILUTION_TOC,
  GuideArticle: CellDilutionGuideArticle,
  faqs: CELL_DILUTION_FAQS,
  countryRules: null,
};

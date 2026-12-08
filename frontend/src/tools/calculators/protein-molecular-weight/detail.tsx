import type { ToolPageDetail } from '@/tools/page-detail';
import { ProteinMolecularWeightGuideArticle } from './ProteinMolecularWeightGuideArticle';
import { PROTEIN_MW_FAQS, PROTEIN_MW_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate peptide molecular weight from a sequence of up to 20 amino acids.',
  asideAriaLabel: 'Interactive Protein Molecular Weight Calculator',
  tocItems: PROTEIN_MW_TOC,
  GuideArticle: ProteinMolecularWeightGuideArticle,
  faqs: PROTEIN_MW_FAQS,
  countryRules: null,
};

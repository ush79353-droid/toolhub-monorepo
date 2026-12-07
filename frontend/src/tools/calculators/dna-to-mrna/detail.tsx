import type { ToolPageDetail } from '@/tools/page-detail';
import { DnaToMrnaGuideArticle } from './DnaToMrnaGuideArticle';
import { DNA_TO_MRNA_FAQS, DNA_TO_MRNA_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Transcribe DNA to mRNA (or reverse) and translate codons to amino acids.',
  asideAriaLabel: 'Interactive DNA to mRNA Converter',
  tocItems: DNA_TO_MRNA_TOC,
  GuideArticle: DnaToMrnaGuideArticle,
  faqs: DNA_TO_MRNA_FAQS,
  countryRules: null,
};

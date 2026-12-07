import type { ToolPageDetail } from '@/tools/page-detail';
import { DnaCopyNumberGuideArticle } from './DnaCopyNumberGuideArticle';
import { DNA_COPY_NUMBER_FAQS, DNA_COPY_NUMBER_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert DNA or RNA concentration to copies per microliter for PCR setup.',
  asideAriaLabel: 'Interactive DNA Copy Number Calculator',
  tocItems: DNA_COPY_NUMBER_TOC,
  GuideArticle: DnaCopyNumberGuideArticle,
  faqs: DNA_COPY_NUMBER_FAQS,
  countryRules: null,
};

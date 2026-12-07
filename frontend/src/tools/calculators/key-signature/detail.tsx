import type { ToolPageDetail } from '@/tools/page-detail';
import { KeySignatureGuideArticle } from './KeySignatureGuideArticle';
import { KS_FAQS, KS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Identify major and minor key signatures, accidentals, relatives, parallels, enharmonics, and the circle of fifths.',
  asideAriaLabel: 'Interactive Key Signature Calculator',
  tocItems: KS_TOC_ITEMS,
  GuideArticle: KeySignatureGuideArticle,
  faqs: KS_FAQS,
  countryRules: null,
};

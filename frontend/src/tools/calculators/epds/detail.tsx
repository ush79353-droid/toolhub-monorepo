import type { ToolPageDetail } from '@/tools/page-detail';
import { EpdsGuideArticle } from './EpdsGuideArticle';
import { EPDS_FAQS, EPDS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Score the 10-item Edinburgh Postnatal Depression Scale (0–30) for the past seven days with Cox-style cut-offs and item 10 safety guidance. Educational perinatal screening — not a diagnosis.',
  asideAriaLabel: 'Interactive EPDS postnatal depression screening calculator',
  tocItems: EPDS_TOC_ITEMS,
  GuideArticle: EpdsGuideArticle,
  faqs: EPDS_FAQS,
  countryRules: null,
};
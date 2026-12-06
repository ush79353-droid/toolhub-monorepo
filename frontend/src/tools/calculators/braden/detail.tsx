import type { ToolPageDetail } from '@/tools/page-detail';
import { BradenScoreGuideArticle } from './BradenScoreGuideArticle';
import { BRADEN_FAQS, BRADEN_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Score the Braden Scale (6–23) for pressure-injury risk. Educational nursing assessment aid — not a diagnosis.',
  asideAriaLabel: 'Interactive Braden Score Calculator',
  tocItems: BRADEN_TOC_ITEMS,
  GuideArticle: BradenScoreGuideArticle,
  faqs: BRADEN_FAQS,
  countryRules: null,
};
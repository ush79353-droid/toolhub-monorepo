import type { ToolPageDetail } from '@/tools/page-detail';
import { BimsGuideArticle } from './BimsGuideArticle';
import { BIMS_FAQS, BIMS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Score the MDS 3.0 Brief Interview for Mental Status (00–15). Standardized screening aid — not a dementia diagnosis.',
  asideAriaLabel: 'Interactive BIMS Calculator',
  tocItems: BIMS_TOC_ITEMS,
  GuideArticle: BimsGuideArticle,
  faqs: BIMS_FAQS,
  countryRules: null,
};
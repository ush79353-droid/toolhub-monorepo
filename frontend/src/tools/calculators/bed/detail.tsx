import type { ToolPageDetail } from '@/tools/page-detail';
import { BedGuideArticle } from './BedGuideArticle';
import { BED_FAQS, BED_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute biologically effective dose (BED) and EQD2 for fractionated radiotherapy using the linear-quadratic model. Educational radiobiology aid — not a prescription.',
  asideAriaLabel: 'Interactive BED Calculator',
  tocItems: BED_TOC_ITEMS,
  GuideArticle: BedGuideArticle,
  faqs: BED_FAQS,
  countryRules: null,
};

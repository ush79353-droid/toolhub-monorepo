import type { ToolPageDetail } from '@/tools/page-detail';
import { BarthelIndexGuideArticle } from './BarthelIndexGuideArticle';
import { BARTHEL_FAQS, BARTHEL_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Score the ten standard Barthel ADL items (0–100). Educational assessment aid — not a diagnosis or proof of safe independent living.',
  asideAriaLabel: 'Interactive Barthel Index Calculator',
  tocItems: BARTHEL_TOC_ITEMS,
  GuideArticle: BarthelIndexGuideArticle,
  faqs: BARTHEL_FAQS,
  countryRules: null,
};
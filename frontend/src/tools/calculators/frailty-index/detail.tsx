import type { ToolPageDetail } from '@/tools/page-detail';
import { FrailtyIndexGuideArticle } from './FrailtyIndexGuideArticle';
import { FRAILTY_INDEX_FAQS, FRAILTY_INDEX_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute the Rockwood cumulative deficit frailty index (FI = present ÷ measured). Educational geriatric context — not diagnosis, prognosis, or care planning.',
  asideAriaLabel: 'Interactive Frailty Index Calculator',
  tocItems: FRAILTY_INDEX_TOC_ITEMS,
  GuideArticle: FrailtyIndexGuideArticle,
  faqs: FRAILTY_INDEX_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

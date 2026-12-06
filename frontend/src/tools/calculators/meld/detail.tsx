import type { ToolPageDetail } from '@/tools/page-detail';
import { MeldGuideArticle } from './MeldGuideArticle';
import { MELD_FAQS, MELD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Educational legacy original MELD and 2016 MELD-Na from bilirubin, creatinine, INR, and sodium — not current OPTN MELD 3.0 allocation.',
  asideAriaLabel: 'Interactive MELD Calculator',
  tocItems: MELD_TOC_ITEMS,
  GuideArticle: MeldGuideArticle,
  faqs: MELD_FAQS,
  countryRules: null,
};

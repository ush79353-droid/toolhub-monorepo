import type { ToolPageDetail } from '@/tools/page-detail';
import { BabyFormulaGuideArticle } from './BabyFormulaGuideArticle';
import { BABY_FORMULA_FAQS, BABY_FORMULA_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Educational infant formula volume guide by age and weight — not a feeding prescription.',
  asideAriaLabel: 'Interactive Baby Formula Calculator',
  tocItems: BABY_FORMULA_TOC_ITEMS,
  GuideArticle: BabyFormulaGuideArticle,
  faqs: BABY_FORMULA_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


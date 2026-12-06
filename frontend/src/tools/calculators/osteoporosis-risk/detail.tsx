import type { ToolPageDetail } from '@/tools/page-detail';
import { OsteoporosisRiskGuideArticle } from './OsteoporosisRiskGuideArticle';
import { OSTEOPOROSIS_FAQS, OSTEOPOROSIS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Osteoporosis Self-Assessment Tool (OST) from age and weight. Educational screening context — not a diagnosis or FRAX estimate.',
  asideAriaLabel: 'Interactive Osteoporosis Risk Calculator',
  tocItems: OSTEOPOROSIS_TOC_ITEMS,
  GuideArticle: OsteoporosisRiskGuideArticle,
  faqs: OSTEOPOROSIS_FAQS,
  countryRules: null,
};

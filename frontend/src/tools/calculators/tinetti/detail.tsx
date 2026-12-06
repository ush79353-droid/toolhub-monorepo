import type { ToolPageDetail } from '@/tools/page-detail';
import { TinettiGuideArticle } from './TinettiGuideArticle';
import { TINETTI_FAQS, TINETTI_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Score the Tinetti POMA balance and gait sections (/28) for educational fall-risk screening. Requires clinical observation.',
  asideAriaLabel: 'Interactive Tinetti Calculator',
  tocItems: TINETTI_TOC,
  GuideArticle: TinettiGuideArticle,
  faqs: TINETTI_FAQS,
  countryRules: null,
};
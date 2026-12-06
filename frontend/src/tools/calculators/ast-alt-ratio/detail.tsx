import type { ToolPageDetail } from '@/tools/page-detail';
import { AstAltRatioGuideArticle } from './AstAltRatioGuideArticle';
import { AST_ALT_FAQS, AST_ALT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate the AST/ALT (De Ritis) ratio from paired enzyme values. Educational laboratory context — not a diagnosis.',
  asideAriaLabel: 'Interactive AST ALT Ratio Calculator',
  tocItems: AST_ALT_TOC_ITEMS,
  GuideArticle: AstAltRatioGuideArticle,
  faqs: AST_ALT_FAQS,
  countryRules: null,
};

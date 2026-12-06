import type { ToolPageDetail } from '@/tools/page-detail';
import { Fib4GuideArticle } from './Fib4GuideArticle';
import { FIB4_FAQS, FIB4_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate FIB-4 and companion APRI from age, AST, ALT, and platelets. Educational fibrosis risk context — not a diagnosis.',
  asideAriaLabel: 'Interactive FIB-4 Calculator',
  tocItems: FIB4_TOC_ITEMS,
  GuideArticle: Fib4GuideArticle,
  faqs: FIB4_FAQS,
  countryRules: null,
};

import type { ToolPageDetail } from '@/tools/page-detail';
import { CompletingTheSquareGuideArticle } from './CompletingTheSquareGuideArticle';
import { CTS_FAQS, CTS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Solve ax² + bx + c = 0 by completing the square — with steps, vertex form, and optional complex roots.',
  asideAriaLabel: 'Interactive Completing the Square Calculator',
  tocItems: CTS_TOC_ITEMS,
  GuideArticle: CompletingTheSquareGuideArticle,
  faqs: CTS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

import type { ToolPageDetail } from '@/tools/page-detail';
import { EliminationMethodGuideArticle } from './EliminationMethodGuideArticle';
import { EM_FAQS, EM_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Solve a₁x + b₁y = c₁ and a₂x + b₂y = c₂ by elimination — with steps, classification, and a live graph.',
  asideAriaLabel: 'Interactive Elimination Method Calculator',
  tocItems: EM_TOC_ITEMS,
  GuideArticle: EliminationMethodGuideArticle,
  faqs: EM_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

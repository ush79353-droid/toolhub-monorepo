import type { ToolPageDetail } from '@/tools/page-detail';
import { MultiplyingBinomialsGuideArticle } from './MultiplyingBinomialsGuideArticle';
import { MB_FAQS, MB_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Expand (a₁x + b₁)(a₂x + b₂) with FOIL — coefficients c₁, c₂, c₃ and a live step-by-step solution.',
  asideAriaLabel: 'Interactive Multiplying Binomials Calculator',
  tocItems: MB_TOC_ITEMS,
  GuideArticle: MultiplyingBinomialsGuideArticle,
  faqs: MB_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

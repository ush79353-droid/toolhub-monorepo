import type { ToolPageDetail } from '@/tools/page-detail';
import { PaperThicknessGuideArticle } from './PaperThicknessGuideArticle';
import { PAPER_THICKNESS_FAQS, PAPER_THICKNESS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate the thickness of a single paper sheet, the total height of a paper stack, or the number of sheets using simple measurements.',
  asideAriaLabel: 'Interactive Paper Thickness Calculator',
  tocItems: PAPER_THICKNESS_TOC_ITEMS,
  GuideArticle: PaperThicknessGuideArticle,
  faqs: PAPER_THICKNESS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


import type { ToolPageDetail } from '@/tools/page-detail';
import { UnderlineTextGuideArticle } from './UnderlineTextGuideArticle';
import { UNDERLINE_FAQS, UNDERLINE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Generate continuous, separated, double, wavy, and dotted Unicode underline styles you can copy and paste—live in your browser, without CSS-only underlines.',
  asideAriaLabel: 'Interactive Underline Text Generator',
  tocItems: UNDERLINE_TOC_ITEMS,
  GuideArticle: UnderlineTextGuideArticle,
  faqs: UNDERLINE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


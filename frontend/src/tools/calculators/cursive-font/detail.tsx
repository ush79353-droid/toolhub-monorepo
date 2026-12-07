import type { ToolPageDetail } from '@/tools/page-detail';
import { CursiveFontGuideArticle } from './CursiveFontGuideArticle';
import { CURSIVE_FONT_FAQS, CURSIVE_FONT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Turn regular text into beautiful cursive, script, and decorative Unicode text. Copy your favorite style instantly.',
  asideAriaLabel: 'Interactive Cursive Font Generator',
  tocItems: CURSIVE_FONT_TOC_ITEMS,
  GuideArticle: CursiveFontGuideArticle,
  faqs: CURSIVE_FONT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


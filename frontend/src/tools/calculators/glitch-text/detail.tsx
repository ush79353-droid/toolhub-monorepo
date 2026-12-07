import type { ToolPageDetail } from '@/tools/page-detail';
import { GlitchTextGuideArticle } from './GlitchTextGuideArticle';
import { GLITCH_TEXT_FAQS, GLITCH_TEXT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Create copyable glitch and Zalgo text with adjustable Unicode combining-mark distortion and live previews.',
  asideAriaLabel: 'Interactive Glitch Text Generator',
  tocItems: GLITCH_TEXT_TOC_ITEMS,
  GuideArticle: GlitchTextGuideArticle,
  faqs: GLITCH_TEXT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


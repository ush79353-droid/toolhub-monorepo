import type { ToolPageDetail } from '@/tools/page-detail';
import { UpsideDownTextGuideArticle } from './UpsideDownTextGuideArticle';
import { UPSIDE_FAQS, UPSIDE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Flip ordinary text into copyable upside-down Unicode characters with normal or reversed text order—live in your browser, without CSS-only rotation.',
  asideAriaLabel: 'Interactive Upside-Down Text Generator',
  tocItems: UPSIDE_TOC_ITEMS,
  GuideArticle: UpsideDownTextGuideArticle,
  faqs: UPSIDE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


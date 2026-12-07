import type { ToolPageDetail } from '@/tools/page-detail';
import { StrikethroughTextGuideArticle } from './StrikethroughTextGuideArticle';
import { SK_FAQS, SK_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert text into Unicode strikethrough (and related overlays) plus a visual censored-text effect—copy each result independently.',
  asideAriaLabel: 'Interactive Strikethrough Text Generator',
  tocItems: SK_TOC_ITEMS,
  GuideArticle: StrikethroughTextGuideArticle,
  faqs: SK_FAQS,
  countryRules: null,
};

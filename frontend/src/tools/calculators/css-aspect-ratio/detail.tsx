import type { ToolPageDetail } from '@/tools/page-detail';
import { CssAspectRatioGuideArticle } from './CssAspectRatioGuideArticle';
import { CSS_AR_FAQS, CSS_AR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate matching width and height for CSS aspect-ratio presets—or a custom ratio—for responsive layouts.',
  asideAriaLabel: 'Interactive CSS Aspect Ratio Calculator',
  tocItems: CSS_AR_TOC_ITEMS,
  GuideArticle: CssAspectRatioGuideArticle,
  faqs: CSS_AR_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


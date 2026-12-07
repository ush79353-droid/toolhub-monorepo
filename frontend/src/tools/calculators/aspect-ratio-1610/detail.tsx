import type { ToolPageDetail } from '@/tools/page-detail';
import { AspectRatio1610GuideArticle } from './AspectRatio1610GuideArticle';
import { AR1610_FAQS, AR1610_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate matching width and height for a 16:10 (8:5) aspect ratio in pixels or physical units.',
  asideAriaLabel: 'Interactive 16:10 Aspect Ratio Calculator',
  tocItems: AR1610_TOC_ITEMS,
  GuideArticle: AspectRatio1610GuideArticle,
  faqs: AR1610_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


import type { ToolPageDetail } from '@/tools/page-detail';
import { AspectRatioGuideArticle } from './AspectRatioGuideArticle';
import { AR_FAQS, AR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Simplify image or screen pixel dimensions to an aspect ratio, or solve for missing width or height from a target ratio.',
  asideAriaLabel: 'Interactive Aspect Ratio Calculator',
  tocItems: AR_TOC_ITEMS,
  GuideArticle: AspectRatioGuideArticle,
  faqs: AR_FAQS,
  countryRules: null,
};

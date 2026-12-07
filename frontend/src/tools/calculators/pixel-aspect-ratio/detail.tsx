import type { ToolPageDetail } from '@/tools/page-detail';
import { PixelAspectRatioGuideArticle } from './PixelAspectRatioGuideArticle';
import { PIXEL_AR_FAQS, PIXEL_AR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate display aspect ratios from pixel width and height, or fill the missing side for common formats like 16:9, 4:3, and 1:1.',
  asideAriaLabel: 'Interactive Pixel Aspect Ratio Calculator',
  tocItems: PIXEL_AR_TOC_ITEMS,
  GuideArticle: PixelAspectRatioGuideArticle,
  faqs: PIXEL_AR_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


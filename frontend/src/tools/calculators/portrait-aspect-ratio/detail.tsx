import type { ToolPageDetail } from '@/tools/page-detail';
import { PortraitAspectRatioGuideArticle } from './PortraitAspectRatioGuideArticle';
import { PORTRAIT_AR_FAQS, PORTRAIT_AR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Resize images and video to 9:16, 2:3, 4:5, or 3:2—enter width or height and keep the selected proportions.',
  asideAriaLabel: 'Interactive Portrait Aspect Ratio Calculator',
  tocItems: PORTRAIT_AR_TOC_ITEMS,
  GuideArticle: PortraitAspectRatioGuideArticle,
  faqs: PORTRAIT_AR_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


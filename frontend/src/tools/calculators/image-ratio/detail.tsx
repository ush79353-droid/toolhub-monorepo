import type { ToolPageDetail } from '@/tools/page-detail';
import { ImageRatioGuideArticle } from './ImageRatioGuideArticle';
import { IR_FAQS, IR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Resize images proportionally, simplify aspect ratios with GCD, and calculate percentage dimension changes from original and new pixel sizes.',
  asideAriaLabel: 'Interactive Image Ratio Calculator',
  tocItems: IR_TOC_ITEMS,
  GuideArticle: ImageRatioGuideArticle,
  faqs: IR_FAQS,
  countryRules: null,
};

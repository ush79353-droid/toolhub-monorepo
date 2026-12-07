import type { ToolPageDetail } from '@/tools/page-detail';
import { PixelsToPrintSizeGuideArticle } from './PixelsToPrintSizeGuideArticle';
import { PPS_FAQS, PPS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert image pixel dimensions and PPI into physical print sizes in inches, centimeters, or millimeters — or reverse-solve required PPI and pixels.',
  asideAriaLabel: 'Interactive Pixels to Print Size Calculator',
  tocItems: PPS_TOC_ITEMS,
  GuideArticle: PixelsToPrintSizeGuideArticle,
  faqs: PPS_FAQS,
  countryRules: null,
};

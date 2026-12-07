import type { ToolPageDetail } from '@/tools/page-detail';
import { CropFactorGuideArticle } from './CropFactorGuideArticle';
import { CF_FAQS, CF_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compare camera sensors to 35mm full-frame, compute crop factor from diagonals, and convert actual focal lengths to full-frame equivalents (or reverse).',
  asideAriaLabel: 'Interactive Crop Factor Calculator',
  tocItems: CF_TOC_ITEMS,
  GuideArticle: CropFactorGuideArticle,
  faqs: CF_FAQS,
  countryRules: null,
};

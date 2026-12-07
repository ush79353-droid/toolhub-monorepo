import type { ToolPageDetail } from '@/tools/page-detail';
import { ScreenRatioGuideArticle } from './ScreenRatioGuideArticle';
import { SCREEN_RATIO_FAQS, SCREEN_RATIO_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find any screen’s aspect ratio from width and height—or fill the missing side from common presets like 16:9, 16:10, and 21:9.',
  asideAriaLabel: 'Interactive Screen Ratio Calculator',
  tocItems: SCREEN_RATIO_TOC_ITEMS,
  GuideArticle: ScreenRatioGuideArticle,
  faqs: SCREEN_RATIO_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


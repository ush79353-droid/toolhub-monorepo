import type { ToolPageDetail } from '@/tools/page-detail';
import { ScreenSizeGuideArticle } from './ScreenSizeGuideArticle';
import { SS_FAQS, SS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert screen diagonal and aspect ratio into width, height, and area — with unit conversions, alternate W×H modes, and optional curved-display chord, arc, and sagitta.',
  asideAriaLabel: 'Interactive Screen Size Calculator',
  tocItems: SS_TOC_ITEMS,
  GuideArticle: ScreenSizeGuideArticle,
  faqs: SS_FAQS,
  countryRules: null,
};

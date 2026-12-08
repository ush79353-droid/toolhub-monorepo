import type { ToolPageDetail } from '@/tools/page-detail';
import { TvSizeGuideArticle } from './TvSizeGuideArticle';
import { TVS_FAQS, TVS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find TV width and height from diagonal and aspect, then read optimal FOV distance, 1′ acuity minimum distance, and PPI for your resolution.',
  asideAriaLabel: 'Interactive TV Size Calculator',
  tocItems: TVS_TOC_ITEMS,
  GuideArticle: TvSizeGuideArticle,
  faqs: TVS_FAQS,
  countryRules: null,
};

import type { ToolPageDetail } from '@/tools/page-detail';
import { PictureFrameGuideArticle } from './PictureFrameGuideArticle';
import { PICTURE_FRAME_FAQS, PICTURE_FRAME_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate picture openings, mat outer sizes, and outer frame dimensions for single pictures or collage grids.',
  asideAriaLabel: 'Interactive Picture Frame Calculator',
  tocItems: PICTURE_FRAME_TOC_ITEMS,
  GuideArticle: PictureFrameGuideArticle,
  faqs: PICTURE_FRAME_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


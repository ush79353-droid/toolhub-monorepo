import type { ToolPageDetail } from '@/tools/page-detail';
import { BlinkFreePhotoGuideArticle } from './BlinkFreePhotoGuideArticle';
import { BF_FAQS, BF_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate the chance of a blink-free group photo and how many frames you need for high confidence under good or bad light.',
  asideAriaLabel: 'Interactive Blink-free Photo Calculator',
  tocItems: BF_TOC_ITEMS,
  GuideArticle: BlinkFreePhotoGuideArticle,
  faqs: BF_FAQS,
  countryRules: null,
};

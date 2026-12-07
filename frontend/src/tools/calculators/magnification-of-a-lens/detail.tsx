import type { ToolPageDetail } from '@/tools/page-detail';
import { MagnificationOfALensGuideArticle } from './MagnificationOfALensGuideArticle';
import { ML_FAQS, ML_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute thin-lens magnification, image distance, and image height from focal length and object distance using the real-is-positive sign convention.',
  asideAriaLabel: 'Interactive Magnification of a Lens Calculator',
  tocItems: ML_TOC_ITEMS,
  GuideArticle: MagnificationOfALensGuideArticle,
  faqs: ML_FAQS,
  countryRules: null,
};

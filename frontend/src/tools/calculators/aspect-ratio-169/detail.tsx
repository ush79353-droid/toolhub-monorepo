import type { ToolPageDetail } from '@/tools/page-detail';
import { AspectRatio169GuideArticle } from './AspectRatio169GuideArticle';
import { AR169_FAQS, AR169_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate matching width and height for a 16:9 widescreen aspect ratio in pixels or physical units.',
  asideAriaLabel: 'Interactive 16:9 Aspect Ratio Calculator',
  tocItems: AR169_TOC_ITEMS,
  GuideArticle: AspectRatio169GuideArticle,
  faqs: AR169_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


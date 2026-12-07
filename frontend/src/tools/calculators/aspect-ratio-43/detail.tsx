import type { ToolPageDetail } from '@/tools/page-detail';
import { AspectRatio43GuideArticle } from './AspectRatio43GuideArticle';
import { AR43_FAQS, AR43_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate matching width and height for a classic 4:3 aspect ratio in pixels or physical units.',
  asideAriaLabel: 'Interactive 4:3 Aspect Ratio Calculator',
  tocItems: AR43_TOC_ITEMS,
  GuideArticle: AspectRatio43GuideArticle,
  faqs: AR43_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


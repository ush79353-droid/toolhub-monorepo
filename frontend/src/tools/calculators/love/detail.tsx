import type { ToolPageDetail } from '@/tools/page-detail';
import { LoveGuideArticle } from './LoveGuideArticle';
import { LOVE_FAQS, LOVE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Enter two names for a playful, deterministic love compatibility percentage — entertainment only, not a scientific relationship measure.',
  asideAriaLabel: 'Interactive Love Calculator',
  tocItems: LOVE_TOC_ITEMS,
  GuideArticle: LoveGuideArticle,
  faqs: LOVE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

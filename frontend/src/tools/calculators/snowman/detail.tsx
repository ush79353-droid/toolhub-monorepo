import type { ToolPageDetail } from '@/tools/page-detail';
import { SnowmanGuideArticle } from './SnowmanGuideArticle';
import { SNOWMAN_FAQS, SNOWMAN_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Design a 2–3 ball snowman with classic proportions, estimate snow volume and mass from density, and check whether your yard has enough snow.',
  asideAriaLabel: 'Interactive Snowman Calculator',
  tocItems: SNOWMAN_TOC_ITEMS,
  GuideArticle: SnowmanGuideArticle,
  faqs: SNOWMAN_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


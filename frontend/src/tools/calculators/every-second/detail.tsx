import type { ToolPageDetail } from '@/tools/page-detail';
import { EverySecondGuideArticle } from './EverySecondGuideArticle';
import { ES_FAQS, ES_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Discover what happens every second around the world, from population growth and internet activity to economic changes and environmental events.',
  asideAriaLabel: 'Interactive Every Second Calculator',
  tocItems: ES_TOC_ITEMS,
  GuideArticle: EverySecondGuideArticle,
  faqs: ES_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


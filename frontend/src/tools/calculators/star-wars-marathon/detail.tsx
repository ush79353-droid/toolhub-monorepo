import type { ToolPageDetail } from '@/tools/page-detail';
import { StarWarsMarathonGuideArticle } from './StarWarsMarathonGuideArticle';
import {
  STAR_WARS_MARATHON_FAQS,
  STAR_WARS_MARATHON_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Plan a Star Wars movie and series marathon—watch time, viewing orders, breaks, daily pacing, and a finish-date estimate.',
  asideAriaLabel: 'Interactive Star Wars Marathon Calculator',
  tocItems: STAR_WARS_MARATHON_TOC_ITEMS,
  GuideArticle: StarWarsMarathonGuideArticle,
  faqs: STAR_WARS_MARATHON_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


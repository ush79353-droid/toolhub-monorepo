import type { ToolPageDetail } from '@/tools/page-detail';
import { RiverRockGuideArticle } from './RiverRockGuideArticle';
import { RIVER_ROCK_FAQS, RIVER_ROCK_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate river rock volume, tonnes, and optional PKR cost for beds and paths. Educational estimate only.',
  asideAriaLabel: 'Interactive River Rock Calculator',
  tocItems: RIVER_ROCK_TOC,
  GuideArticle: RiverRockGuideArticle,
  faqs: RIVER_ROCK_FAQS,
  countryRules: null,
};

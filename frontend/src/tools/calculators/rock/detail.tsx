import type { ToolPageDetail } from '@/tools/page-detail';
import { RockGuideArticle } from './RockGuideArticle';
import { ROCK_FAQS, ROCK_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate rectangular rock fill volume, weight, optional waste, and PKR cost. Educational estimate only.',
  asideAriaLabel: 'Interactive Rock Calculator',
  tocItems: ROCK_TOC,
  GuideArticle: RockGuideArticle,
  faqs: ROCK_FAQS,
  countryRules: null,
};

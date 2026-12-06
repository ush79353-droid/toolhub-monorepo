import type { ToolPageDetail } from '@/tools/page-detail';
import { LandscapeRockGuideArticle } from './LandscapeRockGuideArticle';
import { LANDSCAPE_ROCK_FAQS, LANDSCAPE_ROCK_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate landscaping rock volume for rectangular or circular beds with optional waste.',
  asideAriaLabel: 'Interactive Landscape Rock Calculator',
  tocItems: LANDSCAPE_ROCK_TOC,
  GuideArticle: LandscapeRockGuideArticle,
  faqs: LANDSCAPE_ROCK_FAQS,
  countryRules: null,
};

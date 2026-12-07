import type { ToolPageDetail } from '@/tools/page-detail';
import { BirdAgeGuideArticle } from './BirdAgeGuideArticle';
import { BIRD_AGE_FAQS, BIRD_AGE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert pet bird age to human-year equivalents using species average lifespans.',
  asideAriaLabel: 'Interactive Bird Age Calculator',
  tocItems: BIRD_AGE_TOC,
  GuideArticle: BirdAgeGuideArticle,
  faqs: BIRD_AGE_FAQS,
  countryRules: null,
};

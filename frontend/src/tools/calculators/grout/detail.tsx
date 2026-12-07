import type { ToolPageDetail } from '@/tools/page-detail';
import { GroutGuideArticle } from './GroutGuideArticle';
import { GROUT_FAQS, GROUT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate tile grout volume and dry bag counts from joint width and depth.',
  asideAriaLabel: 'Interactive Grout Calculator',
  tocItems: GROUT_TOC,
  GuideArticle: GroutGuideArticle,
  faqs: GROUT_FAQS,
  countryRules: null,
};

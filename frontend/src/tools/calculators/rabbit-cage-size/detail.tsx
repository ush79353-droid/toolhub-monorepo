import type { ToolPageDetail } from '@/tools/page-detail';
import { RabbitCageSizeGuideArticle } from './RabbitCageSizeGuideArticle';
import { RABBIT_CAGE_FAQS, RABBIT_CAGE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate minimum rabbit cage dimensions from hop distance and body size.',
  asideAriaLabel: 'Interactive Rabbit Cage Size Calculator',
  tocItems: RABBIT_CAGE_TOC,
  GuideArticle: RabbitCageSizeGuideArticle,
  faqs: RABBIT_CAGE_FAQS,
  countryRules: null,
};

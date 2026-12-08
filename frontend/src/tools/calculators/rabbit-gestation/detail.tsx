import type { ToolPageDetail } from '@/tools/page-detail';
import { RabbitGestationGuideArticle } from './RabbitGestationGuideArticle';
import { RABBIT_GESTATION_FAQS, RABBIT_GESTATION_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate rabbit pregnancy milestones from conception or birth date.',
  asideAriaLabel: 'Interactive Rabbit Gestation Calculator',
  tocItems: RABBIT_GESTATION_TOC,
  GuideArticle: RabbitGestationGuideArticle,
  faqs: RABBIT_GESTATION_FAQS,
  countryRules: null,
};

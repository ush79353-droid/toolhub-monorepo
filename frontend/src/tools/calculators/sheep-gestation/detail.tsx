import type { ToolPageDetail } from '@/tools/page-detail';
import { SheepGestationGuideArticle } from './SheepGestationGuideArticle';
import { SHEEP_GESTATION_FAQS, SHEEP_GESTATION_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate sheep lambing dates from mating with a 147-day average.',
  asideAriaLabel: 'Interactive Sheep Gestation Calculator',
  tocItems: SHEEP_GESTATION_TOC,
  GuideArticle: SheepGestationGuideArticle,
  faqs: SHEEP_GESTATION_FAQS,
  countryRules: null,
};

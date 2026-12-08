import type { ToolPageDetail } from '@/tools/page-detail';
import { HorseGestationGuideArticle } from './HorseGestationGuideArticle';
import { HORSE_GESTATION_FAQS, HORSE_GESTATION_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate mare foaling date from mating date with a 338-day midpoint.',
  asideAriaLabel: 'Interactive Horse Gestation Calculator',
  tocItems: HORSE_GESTATION_TOC,
  GuideArticle: HorseGestationGuideArticle,
  faqs: HORSE_GESTATION_FAQS,
  countryRules: null,
};

import type { ToolPageDetail } from '@/tools/page-detail';
import { CattlePerAcreGuideArticle } from './CattlePerAcreGuideArticle';
import { CATTLE_PER_ACRE_FAQS, CATTLE_PER_ACRE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate cattle stocking rate from pasture forage yield, utilization, and animal units.',
  asideAriaLabel: 'Interactive Cattle per Acre Calculator',
  tocItems: CATTLE_PER_ACRE_TOC,
  GuideArticle: CattlePerAcreGuideArticle,
  faqs: CATTLE_PER_ACRE_FAQS,
  countryRules: null,
};

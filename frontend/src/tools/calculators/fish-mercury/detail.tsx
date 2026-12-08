import type { ToolPageDetail } from '@/tools/page-detail';
import { FishMercuryGuideArticle } from './FishMercuryGuideArticle';
import { FISH_MERCURY_FAQS, FISH_MERCURY_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate mercury in a fish serving versus a weekly body-weight reference.',
  asideAriaLabel: 'Interactive Fish Mercury Calculator',
  tocItems: FISH_MERCURY_TOC,
  GuideArticle: FishMercuryGuideArticle,
  faqs: FISH_MERCURY_FAQS,
  countryRules: null,
};

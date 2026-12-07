import type { ToolPageDetail } from '@/tools/page-detail';
import { RoundPoolVolumeGuideArticle } from './RoundPoolVolumeGuideArticle';
import { ROUND_POOL_VOLUME_FAQS, ROUND_POOL_VOLUME_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate round or oval pool fill volume in litres for above-ground or in-ground depths.',
  asideAriaLabel: 'Interactive Round Pool Volume Calculator',
  tocItems: ROUND_POOL_VOLUME_TOC,
  GuideArticle: RoundPoolVolumeGuideArticle,
  faqs: ROUND_POOL_VOLUME_FAQS,
  countryRules: null,
};

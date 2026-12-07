import type { ToolPageDetail } from '@/tools/page-detail';
import { CrushedStoneGuideArticle } from './CrushedStoneGuideArticle';
import { CRUSHED_STONE_FAQS, CRUSHED_STONE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate crushed stone volume and tonnage for rectangular or circular areas.',
  asideAriaLabel: 'Interactive Crushed Stone Calculator',
  tocItems: CRUSHED_STONE_TOC,
  GuideArticle: CrushedStoneGuideArticle,
  faqs: CRUSHED_STONE_FAQS,
  countryRules: null,
};

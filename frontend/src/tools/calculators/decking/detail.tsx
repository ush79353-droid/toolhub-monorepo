import type { ToolPageDetail } from '@/tools/page-detail';
import { DeckingGuideArticle } from './DeckingGuideArticle';
import { DECKING_FAQS, DECKING_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate decking boards, screws or hidden clips, and optional PKR cost. Educational flooring takeoff.',
  asideAriaLabel: 'Interactive Decking Calculator',
  tocItems: DECKING_TOC,
  GuideArticle: DeckingGuideArticle,
  faqs: DECKING_FAQS,
  countryRules: null,
};

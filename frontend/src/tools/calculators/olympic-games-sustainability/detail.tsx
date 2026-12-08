import type { ToolPageDetail } from '@/tools/page-detail';
import { OlympicGamesSustainabilityGuideArticle } from './OlympicGamesSustainabilityGuideArticle';
import {
  OLYMPIC_GAMES_SUSTAINABILITY_FAQS,
  OLYMPIC_GAMES_SUSTAINABILITY_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compare Olympic Games sustainability scores across ecological, social, and economic dimensions.',
  asideAriaLabel: 'Interactive Olympic Games Sustainability Calculator',
  tocItems: OLYMPIC_GAMES_SUSTAINABILITY_TOC,
  GuideArticle: OlympicGamesSustainabilityGuideArticle,
  faqs: OLYMPIC_GAMES_SUSTAINABILITY_FAQS,
  countryRules: null,
};

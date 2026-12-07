import type { ToolPageDetail } from '@/tools/page-detail';
import { PokemonGoCandyGuideArticle } from './PokemonGoCandyGuideArticle';
import { PGC_FAQS, PGC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Plan Pokémon GO mass evolutions from candy on hand—see how many you can evolve, leftover candy, and XP with or without a Lucky Egg.',
  asideAriaLabel: 'Interactive Pokémon Go Candy Calculator',
  tocItems: PGC_TOC_ITEMS,
  GuideArticle: PokemonGoCandyGuideArticle,
  faqs: PGC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


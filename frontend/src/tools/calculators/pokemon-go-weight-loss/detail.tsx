import type { ToolPageDetail } from '@/tools/page-detail';
import { PokemonGoWeightLossGuideArticle } from './PokemonGoWeightLossGuideArticle';
import { POGO_FAQS, POGO_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate walking distance, ShapeSense flat-terrain calories, and rough weight loss while hatching Pokémon GO eggs.',
  asideAriaLabel: 'Interactive Pokémon GO Weight Loss Calculator',
  tocItems: POGO_TOC_ITEMS,
  GuideArticle: PokemonGoWeightLossGuideArticle,
  faqs: POGO_FAQS,
  countryRules: null,
};

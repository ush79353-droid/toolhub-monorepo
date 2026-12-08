import type { ToolPageDetail } from '@/tools/page-detail';
import { DiceRollerGuideArticle } from './DiceRollerGuideArticle';
import { DICE_FAQS, DICE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Roll virtual six-sided dice or custom-faced dice online — cryptographic randomness when available, with session history and face statistics.',
  asideAriaLabel: 'Interactive Dice Roller',
  tocItems: DICE_TOC_ITEMS,
  GuideArticle: DiceRollerGuideArticle,
  faqs: DICE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

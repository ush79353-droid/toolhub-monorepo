import type { ToolPageDetail } from '@/tools/page-detail';
import { Hp5eGuideArticle } from './Hp5eGuideArticle';
import { HP5E_FAQS, HP5E_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate D&D 5e maximum hit points from class Hit Dice, level, Constitution, Hill Dwarf, Tough, and optional multiclassing.',
  asideAriaLabel: 'Interactive HP Calculator 5e – Dungeons & Dragons',
  tocItems: HP5E_TOC_ITEMS,
  GuideArticle: Hp5eGuideArticle,
  faqs: HP5E_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


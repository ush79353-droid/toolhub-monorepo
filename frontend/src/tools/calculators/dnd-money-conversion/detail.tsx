import type { ToolPageDetail } from '@/tools/page-detail';
import { DndMoneyGuideArticle } from './DndMoneyGuideArticle';
import { DND_FAQS, DND_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert, exchange, and split Dungeons & Dragons copper, silver, electrum, gold, and platinum coins.',
  asideAriaLabel: 'Interactive DnD Money Conversion calculator',
  tocItems: DND_TOC_ITEMS,
  GuideArticle: DndMoneyGuideArticle,
  faqs: DND_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


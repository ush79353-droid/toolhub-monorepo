import type { ToolPageDetail } from '@/tools/page-detail';
import { HowManyTablesGuideArticle } from './HowManyTablesGuideArticle';
import { HOW_MANY_TABLES_FAQS, HOW_MANY_TABLES_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Plan event seating: estimate how many people fit at rectangular or round tables, how many tables you need for your guests, and approximate dimensions for a target capacity.',
  asideAriaLabel: 'Interactive How Many Tables Calculator',
  tocItems: HOW_MANY_TABLES_TOC_ITEMS,
  GuideArticle: HowManyTablesGuideArticle,
  faqs: HOW_MANY_TABLES_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


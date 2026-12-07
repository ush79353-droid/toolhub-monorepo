import type { ToolPageDetail } from '@/tools/page-detail';
import { NaNoWriMoGuideArticle } from './NaNoWriMoGuideArticle';
import { NANO_FAQS, NANO_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Plan a word-count goal, track progress, check if you are on pace, and estimate writing time—educational planner, not an official NaNoWriMo product.',
  asideAriaLabel: 'Interactive NaNoWriMo Calculator',
  tocItems: NANO_TOC_ITEMS,
  GuideArticle: NaNoWriMoGuideArticle,
  faqs: NANO_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


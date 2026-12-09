import type { ToolPageDetail } from '@/tools/page-detail';
import { AdditionGuideArticle } from './AdditionGuideArticle';
import { ADD_FAQS, ADD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Add two numbers instantly — integers, decimals, and negatives — with a clear sum and step-by-step explanation.',
  asideAriaLabel: 'Interactive Addition Calculator',
  tocItems: ADD_TOC_ITEMS,
  GuideArticle: AdditionGuideArticle,
  faqs: ADD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

import type { ToolPageDetail } from '@/tools/page-detail';
import { PricePerAcreGuideArticle } from './PricePerAcreGuideArticle';
import { PPA_FAQS, PPA_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate the price per acre of land, compare two land options, and see which property offers the lower cost per acre.',
  asideAriaLabel: 'Interactive Price per Acre Calculator',
  tocItems: PPA_TOC_ITEMS,
  GuideArticle: PricePerAcreGuideArticle,
  faqs: PPA_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


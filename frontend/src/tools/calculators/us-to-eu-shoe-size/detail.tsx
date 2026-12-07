import type { ToolPageDetail } from '@/tools/page-detail';
import { UsToEuShoeGuideArticle } from './UsToEuShoeGuideArticle';
import { USEU_FAQS, USEU_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert US men’s and women’s shoe sizes to EU—or start from foot length—with separate adult and kids charts.',
  asideAriaLabel: 'Interactive US to EU Shoe Size Converter',
  tocItems: USEU_TOC_ITEMS,
  GuideArticle: UsToEuShoeGuideArticle,
  faqs: USEU_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


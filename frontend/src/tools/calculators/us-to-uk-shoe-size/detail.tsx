import type { ToolPageDetail } from '@/tools/page-detail';
import { UsToUkShoeGuideArticle } from './UsToUkShoeGuideArticle';
import { USUK_FAQS, USUK_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert US men’s and women’s shoe sizes to UK (AU men)—or start from foot length—with separate adult and kids charts.',
  asideAriaLabel: 'Interactive US to UK Shoe Size Converter',
  tocItems: USUK_TOC_ITEMS,
  GuideArticle: UsToUkShoeGuideArticle,
  faqs: USUK_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


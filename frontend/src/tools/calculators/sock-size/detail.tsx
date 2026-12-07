import type { ToolPageDetail } from '@/tools/page-detail';
import { SockSizeGuideArticle } from './SockSizeGuideArticle';
import { SOCK_SIZE_FAQS, SOCK_SIZE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find your recommended sock size using US, UK, or EU shoe sizes, foot length, and adult or children’s size charts.',
  asideAriaLabel: 'Interactive Sock Size Calculator',
  tocItems: SOCK_SIZE_TOC_ITEMS,
  GuideArticle: SockSizeGuideArticle,
  faqs: SOCK_SIZE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


import type { ToolPageDetail } from '@/tools/page-detail';
import { PalindromeDateGuideArticle } from './PalindromeDateGuideArticle';
import { PD_FAQS, PD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find palindrome dates between two dates using customizable date formats and explore matching calendar patterns.',
  asideAriaLabel: 'Interactive Palindrome Date Finder',
  tocItems: PD_TOC_ITEMS,
  GuideArticle: PalindromeDateGuideArticle,
  faqs: PD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


import type { ToolPageDetail } from '@/tools/page-detail';
import { SmallCapsGuideArticle } from './SmallCapsGuideArticle';
import { SMC_FAQS, SMC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert ordinary text into Unicode small capital letters for social posts, bios, usernames, and stylish headings—live in your browser.',
  asideAriaLabel: 'Interactive Small Caps Generator',
  tocItems: SMC_TOC_ITEMS,
  GuideArticle: SmallCapsGuideArticle,
  faqs: SMC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


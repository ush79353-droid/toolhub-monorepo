import type { ToolPageDetail } from '@/tools/page-detail';
import { DigitalRootGuideArticle } from './DigitalRootGuideArticle';
import { DR_FAQS, DR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find the digital root of any integer by repeated digit sums — with steps and the mod-9 shortcut.',
  asideAriaLabel: 'Interactive Digital Root Calculator',
  tocItems: DR_TOC_ITEMS,
  GuideArticle: DigitalRootGuideArticle,
  faqs: DR_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

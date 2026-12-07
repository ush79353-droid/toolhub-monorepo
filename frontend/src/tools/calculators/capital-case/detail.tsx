import type { ToolPageDetail } from '@/tools/page-detail';
import { CapitalCaseGuideArticle } from './CapitalCaseGuideArticle';
import { CC_FAQS, CC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert text to Capital Case (Title Case) instantly—or switch to sentence, UPPER, lower, camel, Pascal, snake, kebab, CONSTANT, or alternating case.',
  asideAriaLabel: 'Interactive Capital Case Converter',
  tocItems: CC_TOC_ITEMS,
  GuideArticle: CapitalCaseGuideArticle,
  faqs: CC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


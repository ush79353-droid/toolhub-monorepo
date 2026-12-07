import type { ToolPageDetail } from '@/tools/page-detail';
import { Base64GuideArticle } from './Base64GuideArticle';
import { B64_FAQS, B64_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Encode UTF-8 text to Base64 or decode Base64 back to text—locally in the browser. Encoding is not encryption.',
  asideAriaLabel: 'Interactive Base64 Encoder & Decoder',
  tocItems: B64_TOC_ITEMS,
  GuideArticle: Base64GuideArticle,
  faqs: B64_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

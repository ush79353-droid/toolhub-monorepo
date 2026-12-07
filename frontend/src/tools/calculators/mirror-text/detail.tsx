import type { ToolPageDetail } from '@/tools/page-detail';
import { MirrorTextGuideArticle } from './MirrorTextGuideArticle';
import { MT_FAQS, MT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Reverse or Unicode-mirror text live—by characters, words, or word order—then copy for social posts and creative writing.',
  asideAriaLabel: 'Interactive Mirror Text Generator',
  tocItems: MT_TOC_ITEMS,
  GuideArticle: MirrorTextGuideArticle,
  faqs: MT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


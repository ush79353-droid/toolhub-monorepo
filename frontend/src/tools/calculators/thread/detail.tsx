import type { ToolPageDetail } from '@/tools/page-detail';
import { ThreadGuideArticle } from './ThreadGuideArticle';
import { THREAD_FAQS, THREAD_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate ISO metric thread basic diameters and external/internal tolerance limits.',
  asideAriaLabel: 'Interactive Thread Calculator',
  tocItems: THREAD_TOC,
  GuideArticle: ThreadGuideArticle,
  faqs: THREAD_FAQS,
  countryRules: null,
};

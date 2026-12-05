import type { ToolPageDetail } from '@/tools/page-detail';
import { StopBangGuideArticle } from './StopBangGuideArticle';
import { SB_FAQS, SB_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Screen OSA risk with the eight-item STOP-Bang questionnaire (0–8). Educational screening — not a diagnosis.',
  asideAriaLabel: 'Interactive STOP-BANG Calculator',
  tocItems: SB_TOC_ITEMS,
  GuideArticle: StopBangGuideArticle,
  faqs: SB_FAQS,
  countryRules: null,
};

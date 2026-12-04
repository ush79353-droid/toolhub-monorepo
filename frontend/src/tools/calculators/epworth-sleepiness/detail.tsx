import type { ToolPageDetail } from '@/tools/page-detail';
import { EpworthGuideArticle } from './EpworthGuideArticle';
import { EPWORTH_FAQS, EPWORTH_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Rate eight everyday situations (0–3) for an adult Epworth Sleepiness Scale total (0–24). Educational screening — not a sleep-disorder diagnosis.',
  asideAriaLabel: 'Interactive Epworth Sleepiness Scale Calculator',
  tocItems: EPWORTH_TOC_ITEMS,
  GuideArticle: EpworthGuideArticle,
  faqs: EPWORTH_FAQS,
  countryRules: null,
};

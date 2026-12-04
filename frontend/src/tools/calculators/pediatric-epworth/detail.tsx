import type { ToolPageDetail } from '@/tools/page-detail';
import { PediatricEpworthGuideArticle } from './PediatricEpworthGuideArticle';
import { PESS_FAQS, PESS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Rate eight child/adolescent situations (0–3) for an ESS-CHAD total (0–24). Educational screening — not a sleep-disorder diagnosis.',
  asideAriaLabel: 'Interactive Pediatric Epworth Sleepiness Scale Calculator',
  tocItems: PESS_TOC_ITEMS,
  GuideArticle: PediatricEpworthGuideArticle,
  faqs: PESS_FAQS,
  countryRules: null,
};

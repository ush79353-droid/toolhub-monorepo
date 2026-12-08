import type { ToolPageDetail } from '@/tools/page-detail';
import { DripFaucetGuideArticle } from './DripFaucetGuideArticle';
import { DRIP_FAUCET_FAQS, DRIP_FAUCET_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate water wasted by dripping faucets over minutes, months, or years.',
  asideAriaLabel: 'Interactive Drip Faucet Calculator',
  tocItems: DRIP_FAUCET_TOC,
  GuideArticle: DripFaucetGuideArticle,
  faqs: DRIP_FAUCET_FAQS,
  countryRules: null,
};

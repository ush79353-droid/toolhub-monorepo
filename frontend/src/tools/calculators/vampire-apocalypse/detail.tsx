import type { ToolPageDetail } from '@/tools/page-detail';
import { VampireApocalypseGuideArticle } from './VampireApocalypseGuideArticle';
import { VAMPIRE_FAQS, VAMPIRE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Explore a fictional vampire outbreak with Lotka–Volterra population dynamics—scenarios, custom rates, RK4 simulation, and interactive charts.',
  asideAriaLabel: 'Interactive Vampire Apocalypse Calculator',
  tocItems: VAMPIRE_TOC_ITEMS,
  GuideArticle: VampireApocalypseGuideArticle,
  faqs: VAMPIRE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


import type { ToolPageDetail } from '@/tools/page-detail';
import { ZombieInvasionGuideArticle } from './ZombieInvasionGuideArticle';
import { ZOMBIE_FAQS, ZOMBIE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Explore a fictional SEIZR zombie outbreak: configure contacts, transmission, incubation, and resistance, then watch deterministic daily population curves—entertainment and education only, not a real forecast.',
  asideAriaLabel: 'Interactive Zombie Invasion Calculator',
  tocItems: ZOMBIE_TOC_ITEMS,
  GuideArticle: ZombieInvasionGuideArticle,
  faqs: ZOMBIE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


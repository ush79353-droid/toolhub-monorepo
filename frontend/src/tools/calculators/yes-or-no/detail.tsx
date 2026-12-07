import type { ToolPageDetail } from '@/tools/page-detail';
import { YesOrNoGuideArticle } from './YesOrNoGuideArticle';
import { YESNO_FAQS, YESNO_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Get an instant random YES or NO for games and low-stakes choices—optional question, generate again, session history, and clear 50/50 odds. Not a prediction tool.',
  asideAriaLabel: 'Interactive Yes or No Generator',
  tocItems: YESNO_TOC_ITEMS,
  GuideArticle: YesOrNoGuideArticle,
  faqs: YESNO_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


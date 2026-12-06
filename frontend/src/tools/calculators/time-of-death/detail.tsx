import type { ToolPageDetail } from '@/tools/page-detail';
import { TimeOfDeathGuideArticle } from './TimeOfDeathGuideArticle';
import { TIME_OF_DEATH_FAQS, TIME_OF_DEATH_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Rough algor mortis teaching estimates from body and ambient temperature. Educational only — not legal or clinical fact.',
  asideAriaLabel: 'Interactive Time Of Death Calculator',
  tocItems: TIME_OF_DEATH_TOC,
  GuideArticle: TimeOfDeathGuideArticle,
  faqs: TIME_OF_DEATH_FAQS,
  countryRules: null,
};
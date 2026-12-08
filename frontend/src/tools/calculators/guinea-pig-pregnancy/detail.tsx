import type { ToolPageDetail } from '@/tools/page-detail';
import { GuineaPigPregnancyGuideArticle } from './GuineaPigPregnancyGuideArticle';
import {
  GUINEA_PIG_PREGNANCY_FAQS,
  GUINEA_PIG_PREGNANCY_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate guinea pig due date from breeding date with a 65-day midpoint.',
  asideAriaLabel: 'Interactive Guinea Pig Pregnancy Calculator',
  tocItems: GUINEA_PIG_PREGNANCY_TOC,
  GuideArticle: GuineaPigPregnancyGuideArticle,
  faqs: GUINEA_PIG_PREGNANCY_FAQS,
  countryRules: null,
};

import type { ToolPageDetail } from '@/tools/page-detail';
import { PassiveHouseSavingsGuideArticle } from './PassiveHouseSavingsGuideArticle';
import {
  PASSIVE_HOUSE_SAVINGS_FAQS,
  PASSIVE_HOUSE_SAVINGS_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate PKR construction and heating costs for regular, efficient, and passive houses — and years to pay back the upgrade.',
  asideAriaLabel: 'Interactive Passive House Savings Calculator',
  tocItems: PASSIVE_HOUSE_SAVINGS_TOC,
  GuideArticle: PassiveHouseSavingsGuideArticle,
  faqs: PASSIVE_HOUSE_SAVINGS_FAQS,
  countryRules: null,
};

import type { ToolPageDetail } from '@/tools/page-detail';
import { NewbornHyperbilirubinemiaGuideArticle } from './NewbornHyperbilirubinemiaGuideArticle';
import { NEWBORN_BILI_FAQS, NEWBORN_BILI_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Look up historical AAP 2004 phototherapy and exchange thresholds by age, gestation, and risk factors.',
  asideAriaLabel: 'Interactive Newborn Hyperbilirubinemia Assessment calculator',
  tocItems: NEWBORN_BILI_TOC_ITEMS,
  GuideArticle: NewbornHyperbilirubinemiaGuideArticle,
  faqs: NEWBORN_BILI_FAQS,
  countryRules: null,
};

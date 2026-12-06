import type { ToolPageDetail } from '@/tools/page-detail';
import { MaterialRemovalRateGuideArticle } from './MaterialRemovalRateGuideArticle';
import { MRR_FAQS, MRR_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate machining material removal rate for turning, milling, drilling, grinding, and grooving. Educational estimate only.',
  asideAriaLabel: 'Interactive Material Removal Rate Calculator',
  tocItems: MRR_TOC,
  GuideArticle: MaterialRemovalRateGuideArticle,
  faqs: MRR_FAQS,
  countryRules: null,
};

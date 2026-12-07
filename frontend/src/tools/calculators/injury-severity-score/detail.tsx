import type { ToolPageDetail } from '@/tools/page-detail';
import { IssGuideArticle } from './IssGuideArticle';
import { ISS_FAQS, ISS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Injury Severity Score from six AIS region maxima — educational trauma severity index.',
  asideAriaLabel: 'Interactive Injury Severity Score Calculator',
  tocItems: ISS_TOC_ITEMS,
  GuideArticle: IssGuideArticle,
  faqs: ISS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

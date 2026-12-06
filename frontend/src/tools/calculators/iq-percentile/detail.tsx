import type { ToolPageDetail } from '@/tools/page-detail';
import { IqPercentileGuideArticle } from './IqPercentileGuideArticle';
import { IQ_PERCENTILE_FAQS, IQ_PERCENTILE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert an IQ score to a theoretical percentile on a normal distribution (mean 100). Educational model — not an IQ test or clinical assessment.',
  asideAriaLabel: 'Interactive IQ Percentile Calculator',
  tocItems: IQ_PERCENTILE_TOC_ITEMS,
  GuideArticle: IqPercentileGuideArticle,
  faqs: IQ_PERCENTILE_FAQS,
  countryRules: null,
};
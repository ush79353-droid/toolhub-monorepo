import type { ToolPageDetail } from '@/tools/page-detail';
import { CryptocurrencyFootprintGuideArticle } from './CryptocurrencyFootprintGuideArticle';
import {
  CRYPTOCURRENCY_FOOTPRINT_FAQS,
  CRYPTOCURRENCY_FOOTPRINT_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compare crypto mining energy and carbon intensity with metals using 2018/2021 snapshots.',
  asideAriaLabel: 'Interactive Cryptocurrency Footprint Calculator',
  tocItems: CRYPTOCURRENCY_FOOTPRINT_TOC,
  GuideArticle: CryptocurrencyFootprintGuideArticle,
  faqs: CRYPTOCURRENCY_FOOTPRINT_FAQS,
  countryRules: null,
};

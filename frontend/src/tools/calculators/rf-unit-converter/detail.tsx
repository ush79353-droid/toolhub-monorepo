import type { ToolPageDetail } from '@/tools/page-detail';
import { RfUnitConverterGuideArticle } from './RfUnitConverterGuideArticle';
import { RF_FAQS, RF_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert RF voltage (RMS/peak/peak-to-peak), impedance, and power—including dBm and dBW—for resistive loads with optional current.',
  asideAriaLabel: 'Interactive RF Unit Converter',
  tocItems: RF_TOC_ITEMS,
  GuideArticle: RfUnitConverterGuideArticle,
  faqs: RF_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

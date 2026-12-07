import type { ToolPageDetail } from '@/tools/page-detail';
import { GuitarStringTensionGuideArticle } from './GuitarStringTensionGuideArticle';
import { GST_FAQS, GST_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate ideal guitar string tension from scale length, pitch or frequency, and linear mass density using T = 4μL²f².',
  asideAriaLabel: 'Interactive Guitar String Tension Calculator',
  tocItems: GST_TOC_ITEMS,
  GuideArticle: GuitarStringTensionGuideArticle,
  faqs: GST_FAQS,
  countryRules: null,
};

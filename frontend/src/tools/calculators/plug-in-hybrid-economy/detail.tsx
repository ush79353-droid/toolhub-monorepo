import type { ToolPageDetail } from '@/tools/page-detail';
import { PlugInHybridEconomyGuideArticle } from './PlugInHybridEconomyGuideArticle';
import {
  PLUG_IN_HYBRID_ECONOMY_FAQS,
  PLUG_IN_HYBRID_ECONOMY_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Model PHEV battery vs gas miles, blended L/100 km, and monthly PKR savings versus a regular car.',
  asideAriaLabel: 'Interactive Plug-in Hybrid Economy Calculator',
  tocItems: PLUG_IN_HYBRID_ECONOMY_TOC,
  GuideArticle: PlugInHybridEconomyGuideArticle,
  faqs: PLUG_IN_HYBRID_ECONOMY_FAQS,
  countryRules: null,
};

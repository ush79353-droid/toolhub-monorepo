import type { ToolPageDetail } from '@/tools/page-detail';
import { MinecraftNetherPortalGuideArticle } from './MinecraftNetherPortalGuideArticle';
import { NP_FAQS, NP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert Minecraft Overworld and Nether portal coordinates with the 8:1 horizontal ratio—plus blocks-mode distance—and clear linking caveats.',
  asideAriaLabel: 'Interactive Nether Portal Calculator',
  tocItems: NP_TOC_ITEMS,
  GuideArticle: MinecraftNetherPortalGuideArticle,
  faqs: NP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


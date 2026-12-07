import type { ToolPageDetail } from '@/tools/page-detail';
import { MinecraftCircleGuideArticle } from './MinecraftCircleGuideArticle';
import { MC_FAQS, MC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Generate accurate Minecraft-style pixel circles from diameter and thickness—with a live block grid, exact block count, and a copyable build pattern.',
  asideAriaLabel: 'Interactive Minecraft Circle Generator',
  tocItems: MC_TOC_ITEMS,
  GuideArticle: MinecraftCircleGuideArticle,
  faqs: MC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


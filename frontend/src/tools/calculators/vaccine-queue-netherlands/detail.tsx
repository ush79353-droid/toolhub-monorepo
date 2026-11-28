import type { ToolPageDetail } from '@/tools/page-detail';
import { buildVaccineQueueDetail } from '../vaccine-queue-archive/createRegionModule';
import { VaccineQueueNetherlandsGuideArticle } from './GuideArticle';

export const toolPageDetail: ToolPageDetail = buildVaccineQueueDetail(
  'netherlands',
  VaccineQueueNetherlandsGuideArticle,
);

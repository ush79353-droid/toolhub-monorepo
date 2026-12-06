/**
 * Fence Cost = fence takeoff quantities × unit prices (+ concrete footing).
 *
 * Quantities reuse Omni fence layout (see fence/calculation.ts).
 * Cuboid concrete/post = 8 × w × t × (postLength/3)
 * Cylindrical = 2π × d² × (postLength/3)
 * Total = Σ(qty × price)
 *
 * FAQ sample: 3×$5 + 4×$2 + 42×$1 + 0.5×$10 = $70
 */

import { calculateFence } from '../fence/calculation';
import type { FenceCostResult, PostFootingShape } from './types';

export const SOURCE_NOTE =
  'Omni fence cost: layout counts × unit prices + footing concrete volume.';

export const DISCLAIMER =
  'Educational material cost only. No labor, tax, or waste unless entered in prices.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function concreteVolumePerPostM3(input: {
  footingShape: PostFootingShape;
  postLengthM: number;
  postWidthM: number;
  postThicknessM: number;
  postDiameterM: number;
}): number {
  const depth = input.postLengthM / 3;
  if (input.footingShape === 'cuboid') {
    return 8 * input.postWidthM * input.postThicknessM * depth;
  }
  return 2 * Math.PI * input.postDiameterM ** 2 * depth;
}

export function calculateFenceCost(input: {
  lengthM: number;
  postSpacingM: number;
  heightM: number;
  railsPerSection: number;
  picketWidthM: number;
  picketSpacingM: number;
  footingShape: PostFootingShape;
  postWidthM: number;
  postThicknessM: number;
  postDiameterM: number;
  pricePost: number | null;
  priceRail: number | null;
  pricePicket: number | null;
  priceConcrete: number | null;
}): FenceCostResult {
  const layout = calculateFence({
    lengthM: input.lengthM,
    postSpacingM: input.postSpacingM,
    heightM: input.heightM,
    railsPerSection: input.railsPerSection,
    picketWidthM: input.picketWidthM,
    picketSpacingM: input.picketSpacingM,
  });

  const perPost = concreteVolumePerPostM3({
    footingShape: input.footingShape,
    postLengthM: layout.postLengthM,
    postWidthM: input.postWidthM,
    postThicknessM: input.postThicknessM,
    postDiameterM: input.postDiameterM,
  });
  const concreteVolumeM3 = perPost * layout.posts;

  const costPosts =
    input.pricePost === null ? null : layout.posts * input.pricePost;
  const costRails =
    input.priceRail === null ? null : layout.rails * input.priceRail;
  const costPickets =
    input.pricePicket === null ? null : layout.pickets * input.pricePicket;
  const costConcrete =
    input.priceConcrete === null
      ? null
      : concreteVolumeM3 * input.priceConcrete;
  const parts = [costPosts, costRails, costPickets, costConcrete].filter(
    (v): v is number => v !== null,
  );
  const totalCost = parts.length === 0 ? null : parts.reduce((a, b) => a + b, 0);

  return {
    posts: layout.posts,
    sections: layout.sections,
    postLengthM: layout.postLengthM,
    rails: layout.rails,
    pickets: layout.pickets,
    concreteVolumeM3: round(concreteVolumeM3, 6),
    costPosts: costPosts === null ? null : round(costPosts, 2),
    costRails: costRails === null ? null : round(costRails, 2),
    costPickets: costPickets === null ? null : round(costPickets, 2),
    costConcrete: costConcrete === null ? null : round(costConcrete, 2),
    totalCost: totalCost === null ? null : round(totalCost, 2),
    interpretation:
      totalCost === null
        ? `${layout.posts} posts, ${layout.rails} rails, ${layout.pickets} pickets.`
        : `Total material cost ${round(totalCost, 2)} PKR.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}

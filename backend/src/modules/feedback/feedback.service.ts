import { z } from 'zod';
import { AppError } from '../../middleware/error.middleware';
import { Tool } from '../tools/tool.model';
import {
  ToolFeedbackStat,
  ToolFeedbackVote,
  type FeedbackVoteValue,
} from './feedback.model';

const clientKeySchema = z
  .string()
  .trim()
  .min(8)
  .max(64)
  .regex(/^[a-zA-Z0-9_-]+$/, 'Invalid client key');

export const submitFeedbackBodySchema = z.object({
  vote: z.enum(['yes', 'no']).nullable(),
  clientKey: clientKeySchema,
});

export const listFeedbackQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().trim().max(120).optional().default(''),
  sort: z.enum(['updatedAt', 'yesCount', 'noCount', 'name', 'total']).default('updatedAt'),
  order: z.enum(['asc', 'desc']).default('desc'),
});

export type FeedbackSummaryDto = {
  toolId: string;
  slug: string;
  name: string;
  yesCount: number;
  noCount: number;
  total: number;
  yesPercent: number | null;
  myVote: FeedbackVoteValue | null;
  updatedAt: string;
};

function toSummary(
  row: {
    tool: { toString(): string } | string;
    slug: string;
    name: string;
    yesCount: number;
    noCount: number;
    updatedAt: Date;
  },
  myVote: FeedbackVoteValue | null = null
): FeedbackSummaryDto {
  const yesCount = Math.max(0, row.yesCount);
  const noCount = Math.max(0, row.noCount);
  const total = yesCount + noCount;
  return {
    toolId: typeof row.tool === 'string' ? row.tool : row.tool.toString(),
    slug: row.slug,
    name: row.name,
    yesCount,
    noCount,
    total,
    yesPercent: total > 0 ? Math.round((yesCount / total) * 1000) / 10 : null,
    myVote,
    updatedAt: row.updatedAt.toISOString(),
  };
}

async function refreshStat(toolId: string, slug: string, name: string) {
  const [yesCount, noCount] = await Promise.all([
    ToolFeedbackVote.countDocuments({ tool: toolId, vote: 'yes' }),
    ToolFeedbackVote.countDocuments({ tool: toolId, vote: 'no' }),
  ]);

  return ToolFeedbackStat.findOneAndUpdate(
    { tool: toolId },
    {
      $set: { slug, name, yesCount, noCount },
      $setOnInsert: { tool: toolId },
    },
    { upsert: true, new: true }
  );
}

/**
 * Upsert / clear a browser client's Yes/No vote for a tool slug.
 * One vote per clientKey per tool; counters recomputed from votes.
 */
export async function submitToolFeedback(
  slugRaw: string,
  body: z.infer<typeof submitFeedbackBodySchema>
): Promise<FeedbackSummaryDto> {
  const slug = slugRaw.trim().toLowerCase();
  if (!slug) throw new AppError('Tool slug is required.', 400, 'VALIDATION_ERROR');

  const tool = await Tool.findOne({ slug }).select('_id slug name').lean();
  if (!tool) throw new AppError('Tool not found.', 404, 'NOT_FOUND');

  const toolId = tool._id.toString();
  const { vote, clientKey } = body;
  const existing = await ToolFeedbackVote.findOne({ tool: tool._id, clientKey });

  if (vote == null) {
    if (existing) await existing.deleteOne();
  } else if (!existing) {
    try {
      await ToolFeedbackVote.create({
        tool: tool._id,
        slug: tool.slug,
        clientKey,
        vote,
      });
    } catch {
      // Unique race: update the winning doc instead.
      await ToolFeedbackVote.updateOne(
        { tool: tool._id, clientKey },
        { $set: { vote, slug: tool.slug } }
      );
    }
  } else if (existing.vote !== vote) {
    existing.vote = vote;
    existing.slug = tool.slug;
    await existing.save();
  }

  const stat = await refreshStat(toolId, tool.slug, tool.name);
  if (!stat) throw new AppError('Could not update feedback totals.', 500, 'FEEDBACK_SAVE_FAILED');

  const myVote =
    (await ToolFeedbackVote.findOne({ tool: tool._id, clientKey }).select('vote').lean())?.vote ??
    null;

  return toSummary(stat, myVote);
}

export async function listToolFeedback(
  query: z.infer<typeof listFeedbackQuerySchema>
): Promise<{
  items: FeedbackSummaryDto[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  totals: { yesCount: number; noCount: number; toolsWithVotes: number };
}> {
  const clauses: Record<string, unknown>[] = [
    { $expr: { $gt: [{ $add: ['$yesCount', '$noCount'] }, 0] } },
  ];
  if (query.search) {
    const re = new RegExp(query.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    clauses.push({ $or: [{ name: re }, { slug: re }] });
  }
  const filter = clauses.length === 1 ? clauses[0]! : { $and: clauses };

  const sortDir = query.order === 'asc' ? 1 : -1;
  const skip = (query.page - 1) * query.limit;

  const [total, totalsAgg, items] = await Promise.all([
    ToolFeedbackStat.countDocuments(filter),
    ToolFeedbackStat.aggregate<{
      yesCount: number;
      noCount: number;
      toolsWithVotes: number;
    }>([
      { $match: { $expr: { $gt: [{ $add: ['$yesCount', '$noCount'] }, 0] } } },
      {
        $group: {
          _id: null,
          yesCount: { $sum: '$yesCount' },
          noCount: { $sum: '$noCount' },
          toolsWithVotes: { $sum: 1 },
        },
      },
    ]),
    query.sort === 'total'
      ? ToolFeedbackStat.aggregate([
          { $match: filter },
          { $addFields: { totalVotes: { $add: ['$yesCount', '$noCount'] } } },
          { $sort: { totalVotes: sortDir } },
          { $skip: skip },
          { $limit: query.limit },
        ])
      : ToolFeedbackStat.find(filter)
          .sort({ [query.sort]: sortDir })
          .skip(skip)
          .limit(query.limit)
          .lean(),
  ]);

  const totalsRow = totalsAgg[0];
  const totalPages = Math.max(1, Math.ceil(total / query.limit) || 1);

  return {
    items: items.map((row) =>
      toSummary({
        tool: row.tool,
        slug: row.slug,
        name: row.name,
        yesCount: row.yesCount,
        noCount: row.noCount,
        updatedAt: row.updatedAt instanceof Date ? row.updatedAt : new Date(row.updatedAt),
      })
    ),
    page: query.page,
    limit: query.limit,
    total,
    totalPages,
    totals: {
      yesCount: totalsRow?.yesCount ?? 0,
      noCount: totalsRow?.noCount ?? 0,
      toolsWithVotes: totalsRow?.toolsWithVotes ?? 0,
    },
  };
}

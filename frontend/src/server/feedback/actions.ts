'use server';

import { serverApi, ApiClientError } from '@/server/api/client';
import { getAdminSessionToken } from '@/server/auth/session';
import type { ActionResult } from '@/server/auth/actions';

export type FeedbackVote = 'yes' | 'no';

export type ToolFeedbackSummary = {
  toolId: string;
  slug: string;
  name: string;
  yesCount: number;
  noCount: number;
  total: number;
  yesPercent: number | null;
  myVote: FeedbackVote | null;
  updatedAt: string;
};

export type ToolFeedbackList = {
  items: ToolFeedbackSummary[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  totals: { yesCount: number; noCount: number; toolsWithVotes: number };
};

function fail(error: unknown, fallback: string): ActionResult<never> {
  if (error instanceof ApiClientError) return { success: false, error: error.message };
  return { success: false, error: fallback };
}

/** Public: save Yes/No for a tool (Browser → Server Action → Express → Mongo). */
export async function submitToolFeedbackAction(input: {
  slug: string;
  vote: FeedbackVote | null;
  clientKey: string;
}): Promise<ActionResult<ToolFeedbackSummary>> {
  const slug = input.slug.trim().toLowerCase();
  if (!slug) return { success: false, error: 'Missing tool slug.' };
  if (!input.clientKey || input.clientKey.length < 8) {
    return { success: false, error: 'Missing feedback client key.' };
  }
  try {
    const response = await serverApi.post<ToolFeedbackSummary>(
      `/catalog/tools/${encodeURIComponent(slug)}/feedback`,
      { vote: input.vote, clientKey: input.clientKey }
    );
    if (!response.success || !response.data) {
      return { success: false, error: response.error?.message || 'Failed to save feedback.' };
    }
    return { success: true, data: response.data };
  } catch (error) {
    return fail(error, 'Failed to save feedback.');
  }
}

/** Admin: per-tool Yes/No totals. */
export async function listToolFeedbackAction(query: {
  page: number;
  limit?: number;
  search?: string;
  sort?: 'updatedAt' | 'yesCount' | 'noCount' | 'name' | 'total';
  order?: 'asc' | 'desc';
}): Promise<ActionResult<ToolFeedbackList>> {
  const sessionId = await getAdminSessionToken();
  if (!sessionId) {
    return { success: false, error: 'Authentication session expired. Please sign in again.' };
  }
  try {
    const response = await serverApi.get<ToolFeedbackList>('/admin/tools/feedback', {
      headers: { 'x-admin-session': sessionId },
      params: {
        page: query.page,
        limit: query.limit ?? 20,
        search: query.search || undefined,
        sort: query.sort,
        order: query.order,
      },
    });
    if (!response.success || !response.data) {
      return { success: false, error: response.error?.message || 'Failed to load feedback.' };
    }
    return { success: true, data: response.data };
  } catch (error) {
    return fail(error, 'Failed to load feedback.');
  }
}

'use server';

import { ApiClientError, serverApi } from '@/server/api/client';
import type { ActionResult } from '@/server/auth/actions';
import { getAdminSessionToken } from '@/server/auth/session';
import { validateContact, type ContactDraft, type ContactSubject } from '@/components/contact/contact-message';

export type ContactStatus = 'new' | 'read';

export type ContactMessageItem = {
  id: string;
  name: string;
  email: string;
  subject: ContactSubject;
  subjectLabel: string;
  message: string;
  status: ContactStatus;
  emailSent: boolean;
  createdAt: string;
};

export type ContactMessageList = {
  items: ContactMessageItem[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  unread: number;
};

const SUBJECTS = new Set<ContactSubject>(['general', 'mistake', 'suggestion', 'business']);

function fail(error: unknown, fallback: string): ActionResult<never> {
  if (error instanceof ApiClientError) return { success: false, error: error.message };
  return { success: false, error: fallback };
}

export async function submitContactAction(
  input: ContactDraft & { captchaToken: string }
): Promise<ActionResult<{ id: string; emailSent: boolean }>> {
  const errors = validateContact(input);
  const captchaToken = input.captchaToken.trim();
  if (Object.keys(errors).length > 0 || !SUBJECTS.has(input.subject as ContactSubject)) {
    return { success: false, error: 'Check the form and try again.' };
  }
  if (!captchaToken) {
    return { success: false, error: 'Complete the security check and try again.' };
  }
  try {
    const response = await serverApi.post<{ id: string; emailSent: boolean }>('/contact', {
      name: input.name.trim(),
      email: input.email.trim(),
      subject: input.subject,
      message: input.message.trim(),
      captchaToken,
    });
    if (!response.success || !response.data) {
      return { success: false, error: response.error?.message || 'Your message could not be saved.' };
    }
    return { success: true, data: response.data };
  } catch (error) {
    return fail(error, 'Your message could not be saved.');
  }
}

export async function listContactMessagesAction(query: {
  page: number;
  limit?: number;
  search?: string;
  status?: ContactStatus | 'all';
}): Promise<ActionResult<ContactMessageList>> {
  const sessionId = await getAdminSessionToken();
  if (!sessionId) {
    return { success: false, error: 'Authentication session expired. Please sign in again.' };
  }
  try {
    const response = await serverApi.get<ContactMessageList>('/admin/contacts', {
      headers: { 'x-admin-session': sessionId },
      params: {
        page: query.page,
        limit: query.limit ?? 20,
        search: query.search || undefined,
        status: query.status ?? 'all',
      },
    });
    if (!response.success || !response.data) {
      return { success: false, error: response.error?.message || 'Failed to load contact messages.' };
    }
    return { success: true, data: response.data };
  } catch (error) {
    return fail(error, 'Failed to load contact messages.');
  }
}

export async function setContactStatusAction(
  id: string,
  status: ContactStatus
): Promise<ActionResult<{ id: string; status: ContactStatus }>> {
  const sessionId = await getAdminSessionToken();
  if (!sessionId) {
    return { success: false, error: 'Authentication session expired. Please sign in again.' };
  }
  try {
    const response = await serverApi.patch<{ id: string; status: ContactStatus }>(
      `/admin/contacts/${encodeURIComponent(id)}`,
      { status },
      { headers: { 'x-admin-session': sessionId } }
    );
    if (!response.success || !response.data) {
      return { success: false, error: response.error?.message || 'Could not update this message.' };
    }
    return { success: true, data: response.data };
  } catch (error) {
    return fail(error, 'Could not update this message.');
  }
}

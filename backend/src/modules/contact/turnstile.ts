import { env } from '../../config/env';
import { AppError } from '../../middleware/error.middleware';
import { logger } from '../../utils/logger';

type TurnstileResult = {
  success?: boolean;
  'error-codes'?: string[];
};

export function turnstileAccepted(result: TurnstileResult): boolean {
  return result.success === true;
}

export async function verifyTurnstileToken(token: string): Promise<void> {
  const secret = env.TURNSTILE_SECRET_KEY.trim();
  if (!secret) {
    logger.error('[Contact] TURNSTILE_SECRET_KEY is missing, so the message was not saved.');
    throw new AppError(
      'The contact form security check is not available right now.',
      503,
      'CAPTCHA_UNAVAILABLE'
    );
  }

  let response: Response;
  try {
    response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token }),
    });
  } catch (error) {
    logger.error('[Contact] Turnstile verification request failed', error);
    throw new AppError(
      'The security check could not be completed. Please try again.',
      503,
      'CAPTCHA_UNAVAILABLE'
    );
  }

  const result = (await response.json().catch(() => ({}))) as TurnstileResult;
  if (!response.ok || !turnstileAccepted(result)) {
    logger.warn('[Contact] Turnstile rejected a contact submission', {
      status: response.status,
      codes: result['error-codes'] ?? [],
    });
    throw new AppError('Complete the security check and try again.', 400, 'CAPTCHA_FAILED');
  }
}

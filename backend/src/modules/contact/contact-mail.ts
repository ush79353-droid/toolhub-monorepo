const SUBJECT_LABELS: Record<string, string> = {
  general: 'General question',
  mistake: 'Report a mistake',
  suggestion: 'Suggest a tool',
  business: 'Business enquiry',
};

export function contactSubjectLabel(subject: string): string {
  return SUBJECT_LABELS[subject] ?? 'your message';
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function contactThankYouMail(input: { name: string; subject: string; siteUrl: string }): {
  subject: string;
  text: string;
  html: string;
} {
  const name = input.name.trim() || 'there';
  const topic = contactSubjectLabel(input.subject);
  const site = input.siteUrl.replace(/\/+$/, '') || 'https://omegacalculators.com';
  const subject = 'We received your message';
  const text = [
    `Hello ${name},`,
    '',
    `Thank you for writing to Omega Calculators about “${topic}”.`,
    'Your message is saved, and we will reply to this email address.',
    'We usually reply within 3 to 5 business days.',
    '',
    'If you did not send this, you can ignore this email.',
    '',
    'Omega Calculators',
    site,
  ].join('\n');
  const html = `<p>Hello ${escapeHtml(name)},</p>
<p>Thank you for writing to Omega Calculators about <strong>${escapeHtml(topic)}</strong>.</p>
<p>Your message is saved, and we will reply to this email address. We usually reply within 3 to 5 business days.</p>
<p>If you did not send this, you can ignore this email.</p>
<p><a href="${escapeHtml(site)}">Omega Calculators</a></p>`;
  return { subject, text, html };
}

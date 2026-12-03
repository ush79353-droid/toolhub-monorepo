import assert from 'node:assert/strict';
import test from 'node:test';
import { contactThankYouMail } from './contact-mail';

test('thank-you mail escapes the name and names the subject', () => {
  const mail = contactThankYouMail({
    name: 'Ada <script>',
    subject: 'mistake',
    siteUrl: 'https://omegacalculators.com/',
  });
  assert.equal(mail.subject, 'We received your message');
  assert.match(mail.text, /Ada <script>/);
  assert.match(mail.text, /Report a mistake/);
  assert.match(mail.html, /Ada &lt;script&gt;/);
  assert.doesNotMatch(mail.html, /<script>/);
  assert.match(mail.html, /https:\/\/omegacalculators.com"/);
});

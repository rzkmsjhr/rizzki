import { z } from 'astro/zod';
import { CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL, RESEND_API_KEY } from 'astro:env/server';
import { verifyChallenge } from '../../lib/security/challenge';
import { defineJsonEndpoint } from '../../lib/security/endpoint';
import { HttpError, json } from '../../lib/security/http';
import { isTurnstileEnabled } from '../../lib/security/turnstile';

export const prerender = false;

const TOPIC_LABELS: Record<'web' | 'ai' | 'lead' | 'pm' | 'other', string> = {
  web: 'Digital presence & web engineering',
  ai: 'AI-era tooling & workflow optimization',
  lead: 'Tech leadership & architecture',
  pm: 'Direct project management & IT mentoring',
  other: 'General inquiry',
};

/** Quote unquoted display names containing dots (e.g. `rizzki.id <hello@rizzki.id>`) for strict RFC 5322. */
function formatFromHeader(raw: string): string {
  const match = raw.trim().match(/^([^<"]+?)\s*<([^>]+)>$/);
  if (match && match[1].includes('.')) {
    return `"${match[1].trim()}" <${match[2].trim()}>`;
  }
  return raw.trim();
}

const contactSchema = z.object({
  name: z.string().trim().min(2, 'must be at least 2 characters').max(100),
  email: z.string().trim().email('must be a valid email address').max(160),
  topic: z.enum(['web', 'ai', 'lead', 'pm', 'other']),
  message: z.string().trim().min(10, 'must be at least 10 characters').max(3000),
  website: z.string().max(200).optional(),
  locale: z.enum(['en', 'id']).optional(),
  challengeToken: z.string().max(512).optional(),
  challengeAnswer: z.string().trim().max(20).optional(),
});

export const { POST, ALL } = defineJsonEndpoint({
  name: 'contact',
  schema: contactSchema,
  rateLimit: { limit: 5, windowMs: 10 * 60 * 1000 },
  maxBytes: 8 * 1024,
  turnstile: true,
  handler: async (input) => {
    // Honeypot: accept silently so bots do not retry.
    if (input.website && input.website.trim().length > 0) {
      return json(200, { ok: true });
    }

    // Link-spam guard: reject messages stuffed with links.
    const linkCount = (input.message.match(/(?:https?:\/\/|www\.)/gi) ?? []).length;
    if (linkCount >= 4) {
      throw new HttpError(400, 'Please include fewer than 4 links in your message.');
    }

    // Built-in human check when Cloudflare Turnstile is not configured.
    if (!isTurnstileEnabled()) {
      const check = verifyChallenge(input.challengeToken, input.challengeAnswer);
      if (check === 'too_fast') {
        throw new HttpError(400, 'Please wait a couple seconds before submitting.');
      }
      if (check === 'expired' || check === 'reused') {
        throw new HttpError(400, 'Verification expired. Please refresh the question and try again.');
      }
      if (check !== 'ok') {
        throw new HttpError(400, 'Verification answer did not match. Please try again.');
      }
    }

    const to = CONTACT_TO_EMAIL?.trim() || 'workwith.rizzki@gmail.com';
    const from = formatFromHeader(CONTACT_FROM_EMAIL?.trim() || 'rizzki.id <onboarding@resend.dev>');
    const topicLabel = TOPIC_LABELS[input.topic];
    const safeName = input.name.replace(/[\r\n]+/g, ' ');

    if (!RESEND_API_KEY) {
      if (import.meta.env.DEV) {
        console.info('[api:contact:dev] Submission received (no RESEND_API_KEY configured):', {
          name: safeName,
          email: input.email,
          topic: topicLabel,
          locale: input.locale ?? 'en',
          messageLength: input.message.length,
        });
        return json(200, { ok: true, mode: 'dev' });
      }
      throw new HttpError(
        503,
        'Email delivery is not configured yet. Please email workwith.rizzki@gmail.com or chat on WhatsApp.'
      );
    }

    const text = [
      `New message from rizzki.id (${input.locale === 'id' ? 'ID' : 'EN'})`,
      '',
      `Name: ${safeName}`,
      `Email: ${input.email}`,
      `Topic: ${topicLabel}`,
      '',
      'Message:',
      input.message,
    ].join('\n');

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: input.email,
        subject: `[rizzki.id] ${topicLabel} from ${safeName}`,
        text,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      console.error('[api:contact] Resend error:', res.status, errBody.slice(0, 500));
      throw new HttpError(
        502,
        'Could not deliver your message right now. Please email workwith.rizzki@gmail.com or chat on WhatsApp.'
      );
    }

    return json(200, { ok: true });
  },
});

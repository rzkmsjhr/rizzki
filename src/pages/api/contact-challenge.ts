import type { APIContext, APIRoute } from 'astro';
import { createChallenge } from '../../lib/security/challenge';
import { clientIp, json } from '../../lib/security/http';
import { rateLimit } from '../../lib/security/rate-limit';

export const prerender = false;

function safeClientAddress(ctx: APIContext): string | undefined {
  try {
    return ctx.clientAddress;
  } catch {
    return undefined;
  }
}

export const GET: APIRoute = (ctx) => {
  const ip = clientIp(ctx.request, safeClientAddress(ctx));
  const limit = rateLimit(`contact-challenge:${ip}`, { limit: 30, windowMs: 10 * 60 * 1000 });
  if (!limit.ok) {
    return json(
      429,
      { error: 'Too many requests. Please slow down.' },
      { 'Retry-After': String(limit.retryAfter) }
    );
  }
  return json(200, createChallenge());
};

export const ALL: APIRoute = () => json(405, { error: 'Method not allowed.' }, { Allow: 'GET' });

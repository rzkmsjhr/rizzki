/**
 * Server-verified, stateless HMAC math challenge for the contact form.
 * Acts as an immediate built-in human check when Cloudflare Turnstile keys are not set.
 * Zero external dependencies; uses only node:crypto.
 */
import { createHmac, randomBytes, randomInt, timingSafeEqual } from 'node:crypto';
import { getSecret } from 'astro:env/server';

const CHALLENGE_TTL_MS = 15 * 60 * 1000;
const MIN_FILL_MS = 2500;
const MAX_NONCE_CACHE = 5000;

interface ChallengePayload {
  answer: number;
  nonce: string;
  issuedAt: number;
  expiresAt: number;
}

export type ChallengeStatus = 'ok' | 'invalid' | 'expired' | 'too_fast' | 'reused' | 'wrong';

let fallbackSecret: Buffer | null = null;
function getSecretKey(): Buffer {
  const envSecret =
    getSecret('KEYSTATIC_SECRET')?.trim() ||
    (typeof process !== 'undefined' ? process.env?.KEYSTATIC_SECRET?.trim() : undefined);
  if (envSecret) return Buffer.from(envSecret, 'utf8');
  if (!fallbackSecret) fallbackSecret = randomBytes(32);
  return fallbackSecret;
}

// Single-use nonce tracker to block replay of already solved tokens.
const usedNonces = new Map<string, number>();

function pruneNonces(now: number): void {
  for (const [nonce, expiresAt] of usedNonces) {
    if (expiresAt <= now) usedNonces.delete(nonce);
  }
  if (usedNonces.size > MAX_NONCE_CACHE) {
    const excess = usedNonces.size - MAX_NONCE_CACHE;
    const iter = usedNonces.keys();
    for (let i = 0; i < excess; i++) {
      const k = iter.next().value;
      if (k !== undefined) usedNonces.delete(k);
    }
  }
}

function sign(payloadB64: string): string {
  return createHmac('sha256', getSecretKey()).update(payloadB64).digest('base64url');
}

export function createChallenge(now = Date.now()): { prompt: string; token: string } {
  const a = randomInt(2, 10);
  const b = randomInt(1, 9);
  const nonce = randomBytes(12).toString('base64url');
  const payload: ChallengePayload = {
    answer: a + b,
    nonce,
    issuedAt: now,
    expiresAt: now + CHALLENGE_TTL_MS,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sigB64 = sign(payloadB64);
  return {
    prompt: `${a} + ${b}`,
    token: `${payloadB64}.${sigB64}`,
  };
}

export function verifyChallenge(
  token: unknown,
  rawAnswer: unknown,
  now = Date.now()
): ChallengeStatus {
  if (typeof token !== 'string' || token.length === 0 || token.length > 512) return 'invalid';
  const dot = token.indexOf('.');
  if (dot <= 0 || dot !== token.lastIndexOf('.')) return 'invalid';

  const payloadB64 = token.slice(0, dot);
  const sigB64 = token.slice(dot + 1);
  if (!payloadB64 || !sigB64) return 'invalid';

  const expectedSig = Buffer.from(sign(payloadB64), 'utf8');
  const providedSig = Buffer.from(sigB64, 'utf8');
  if (expectedSig.length !== providedSig.length || !timingSafeEqual(expectedSig, providedSig)) {
    return 'invalid';
  }

  let payload: ChallengePayload;
  try {
    payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as ChallengePayload;
  } catch {
    return 'invalid';
  }

  if (
    typeof payload?.answer !== 'number' ||
    typeof payload?.nonce !== 'string' ||
    typeof payload?.issuedAt !== 'number' ||
    typeof payload?.expiresAt !== 'number'
  ) {
    return 'invalid';
  }

  if (now > payload.expiresAt) return 'expired';
  if (now - payload.issuedAt < MIN_FILL_MS) return 'too_fast';

  pruneNonces(now);
  if (usedNonces.has(payload.nonce)) return 'reused';

  if (typeof rawAnswer !== 'string') return 'wrong';
  const trimmed = rawAnswer.trim();
  if (!/^-?\d+$/.test(trimmed)) return 'wrong';
  if (Number(trimmed) !== payload.answer) return 'wrong';

  // Mark used only after a valid answer so honest users can fix typos.
  usedNonces.set(payload.nonce, payload.expiresAt);
  return 'ok';
}

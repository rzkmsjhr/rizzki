/**
 * Build step: writes Cloudflare Workers Static Assets `_headers` (with the union of
 * per-page CSP inline-script SHA-256 hashes) into the built client directory.
 *
 * Cloudflare `_headers` applies to static assets served from `ASSETS`. Dynamic routes
 * (`/api/*`, `/keystatic*`, `/<CMS_PATH>`) receive headers from `src/middleware.ts`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import { inlineScriptHashes, securityHeaders, thirdPartyFromEnv } from '../lib/security/headers';

function walkHtml(dir: string, base = dir): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full, base));
    else if (entry.name.endsWith('.html')) out.push(path.relative(base, full).split(path.sep).join('/'));
  }
  return out;
}

export default function staticSecurityHeaders(opts: { production: boolean; https: boolean }): AstroIntegration {
  return {
    name: 'agency:static-security-headers',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const clientDir = fileURLToPath(dir);
        const files = walkHtml(clientDir);

        // Use the union of all inline-script hashes shipped in prerendered HTML.
        // Still strict: only scripts emitted by this build are permitted.
        const scriptHashes = [
          ...new Set(files.flatMap((file) => inlineScriptHashes(fs.readFileSync(path.join(clientDir, file), 'utf8')))),
        ];
        const values = securityHeaders({
          kind: 'page',
          scriptHashes,
          production: opts.production,
          https: opts.https,
          thirdParty: thirdPartyFromEnv(process.env),
        });

        const lines = [
          '/_astro/*',
          '  Cache-Control: public, max-age=31536000, immutable',
          '',
          '/*',
          ...Object.entries(values).map(([key, value]) => `  ${key}: ${value}`),
          '',
        ];

        const target = new URL('_headers', dir);
        fs.writeFileSync(target, lines.join('\n'), 'utf8');
        logger.info(`Wrote Cloudflare _headers for ${files.length} prerendered pages to ${fileURLToPath(target)}`);
      },
    },
  };
}

import { absoluteUrl } from "../../data/metaData";

export const dynamic = "force-static";

// A crawler obeys only its own group, so each group repeats the private paths.
// Login-only pages are kept out of search by X-Robots-Tag (next.config.mjs).
const privatePaths = ["/admin/", "/api/admin/", "/onboarding"]
  .map((path) => `Disallow: ${path}`)
  .join("\n");

const body = `User-agent: *
Content-Signal: search=yes, ai-input=yes
Allow: /
${privatePaths}

# AI search and user-requested fetches
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Perplexity-User
Content-Signal: search=yes, ai-input=yes
Allow: /
${privatePaths}

# AI model training. To opt out, replace "Allow: /" with "Disallow: /" here.
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Google-Extended
User-agent: Applebot-Extended
User-agent: CCBot
Allow: /
${privatePaths}

Sitemap: ${absoluteUrl("/sitemap.xml")}
`;

export function GET() {
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

import { articleLinks } from "../lib/markdown";
import { absoluteUrl, siteConfig } from "../../data/metaData";

export const dynamic = "force-dynamic";

export async function GET() {
  const articles = await articleLinks().catch((error) => {
    console.error("[LLMS_TXT]", error);
    return "";
  });
  const body = `# ${siteConfig.siteName}

> ${siteConfig.description}

Any page below is also available as Markdown: send \`Accept: text/markdown\` or add \`.md\` to the URL.

## Main pages

- [Courses](${absoluteUrl("/courses")}): programmes, levels and how to enrol
- [About](${absoluteUrl("/about")}): teaching approach, admission and FAQs
- [Riyaz Planner](${absoluteUrl("/product")}): practice journal, price and ordering
- [Contact](${absoluteUrl("/contact")}): phone, WhatsApp, email and hours

## Articles

- [All articles](${absoluteUrl("/articles")})
${articles}

## API

- [OpenAPI description](${absoluteUrl("/openapi.json")}): public, read-only article search
`;
  return new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}

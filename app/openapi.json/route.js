import { siteConfig } from "../../data/metaData";

export const dynamic = "force-static";

const article = { $ref: "#/components/schemas/Article" };
const json = (schema) => ({ "application/json": { schema } });

export function GET() {
  return Response.json({
    openapi: "3.1.0",
    info: {
      title: "Tamasha Bhawan articles",
      version: "1.0.0",
      description: "Public, read-only access to published articles. No authentication.",
    },
    servers: [{ url: siteConfig.siteUrl }],
    paths: {
      "/api/articles": {
        get: {
          operationId: "listArticles",
          summary: "List or search published articles, newest first",
          parameters: [
            { name: "search", in: "query", schema: { type: "string" } },
            { name: "category", in: "query", schema: { type: "string" } },
          ],
          responses: {
            200: { description: "Articles", content: json({ type: "array", items: article }) },
          },
        },
      },
      "/api/articles/{slug}": {
        get: {
          operationId: "getArticle",
          summary: "Get one article and related articles",
          parameters: [{ name: "slug", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: {
              description: "Article",
              content: json({
                type: "object",
                properties: { article, related: { type: "array", items: article } },
              }),
            },
            404: { description: "No published article has this slug" },
          },
        },
      },
    },
    components: {
      schemas: {
        Article: {
          type: "object",
          properties: {
            slug: { type: "string" },
            title: { type: "string" },
            excerpt: { type: ["string", "null"] },
            content: { type: "string", description: "Markdown" },
            category: { type: "string" },
            tags: { type: "array", items: { type: "string" } },
            authorName: { type: "string" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
      },
    },
  });
}

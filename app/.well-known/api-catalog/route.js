import { absoluteUrl } from "../../../data/metaData";

export const dynamic = "force-static";

// RFC 9727 API catalog.
export function GET() {
  return new Response(
    JSON.stringify({
      linkset: [
        {
          anchor: absoluteUrl("/api/articles"),
          "service-desc": [
            { href: absoluteUrl("/openapi.json"), type: "application/openapi+json" },
          ],
          "service-doc": [{ href: absoluteUrl("/llms.txt"), type: "text/markdown" }],
        },
      ],
    }),
    { headers: { "Content-Type": "application/linkset+json" } }
  );
}

import { renderMarkdown } from "../../../lib/markdown";
import { absoluteUrl } from "../../../../data/metaData";

export const dynamic = "force-dynamic";

// Reached through proxy.js: "Accept: text/markdown" or a .md suffix.
export async function GET(_req, { params }) {
  const path = `/${((await params).path || []).join("/")}`;
  const markdown = await renderMarkdown(path);
  if (markdown === null) return new Response("Not found\n", { status: 404 });
  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      Link: `<${absoluteUrl(path)}>; rel="canonical"`,
    },
  });
}

import { listArticles } from "./lib/content";
import { absoluteUrl } from "../data/metaData";

export const dynamic = "force-dynamic";

// Canonical, indexable pages only. lastModified is set only where we know it.
export default async function sitemap() {
  const pages = ["/", "/about", "/courses", "/articles", "/product", "/contact"].map(
    (path) => ({ url: absoluteUrl(path) })
  );

  try {
    const articles = await listArticles();
    return [
      ...pages,
      ...articles.map((article) => ({
        url: absoluteUrl(`/articles/${article.slug}`),
        lastModified: article.updatedAt,
      })),
    ];
  } catch (error) {
    console.error("[SITEMAP_GEN_ERROR]", error);
    return pages;
  }
}

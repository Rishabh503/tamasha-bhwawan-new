import ArticlesHub from "../../components/articles/ArticlesHub";
import { JsonLd } from "../../components/general/JsonLd";
import { articlesPageMetadata, breadcrumbJsonLd } from "../../data/metaData";
import { listArticles } from "../lib/content";

export const metadata = articlesPageMetadata;

export default async function ArticlesPage({ searchParams }) {
  const { search } = await searchParams;
  const searchQuery = typeof search === "string" ? search.trim() : "";
  const articles = await listArticles({ search: searchQuery });

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Articles", path: "/articles" }])} />
      <ArticlesHub articles={articles} searchQuery={searchQuery} />
    </>
  );
}

import { notFound } from "next/navigation";
import ArticleReader from "../../../components/articles/ArticleReader";
import { JsonLd } from "../../../components/general/JsonLd";
import { articleJsonLd, breadcrumbJsonLd, pageMetadata } from "../../../data/metaData";
import { getArticle, getRelatedArticles } from "../../lib/content";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  return pageMetadata({
    title: article.title,
    description: article.excerpt || `${article.title}, an article by ${article.authorName}.`,
    path: `/articles/${article.slug}`,
    image: article.coverImage,
    openGraph: {
      type: "article",
      publishedTime: article.createdAt,
      modifiedTime: article.updatedAt,
      authors: [article.authorName],
    },
  });
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();
  const related = await getRelatedArticles(article);

  return (
    <>
      <JsonLd data={articleJsonLd(article)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Articles", path: "/articles" },
          { name: article.title, path: `/articles/${article.slug}` },
        ])}
      />
      <ArticleReader article={article} related={related} />
    </>
  );
}

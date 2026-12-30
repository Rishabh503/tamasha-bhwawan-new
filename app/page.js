import HomePage from "../components/homepage/HomePage";
import { JsonLd } from "../components/general/JsonLd";
import { homeFaqs } from "../data/faq";
import { faqJsonLd, homePageMetadata } from "../data/metaData";
import { listArticles } from "./lib/content";

export const metadata = homePageMetadata;
export const revalidate = 600;

export default async function Page() {
  // The homepage must still render if the database is unreachable.
  const articles = await listArticles({ take: 3 }).catch((error) => {
    console.error("[HOME_ARTICLES]", error);
    return [];
  });

  return (
    <>
      <JsonLd data={faqJsonLd(homeFaqs, "/")} />
      <HomePage articles={articles} />
    </>
  );
}

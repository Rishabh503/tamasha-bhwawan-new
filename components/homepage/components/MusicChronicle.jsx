import Heading from "../../general/Heading";
import Link from "next/link";
import ArticleCover from "../../articles/ArticleCover";

export default function MusicChronicle({ articles }) {
  if (articles.length === 0) return null;
  const [lead, ...rest] = articles;

  return (
    <section id="chronicle" className="wrap section scroll-mt-[68px]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Heading hindi="शास्त्र">Read about the music</Heading>
        <Link className="link font-semibold" href="/articles">All articles</Link>
      </div>
      <div className="mt-10 grid gap-x-6 gap-y-12 lg:mt-14 lg:grid-cols-12">
        <Link href={`/articles/${lead.slug}`} className="rise group lg:col-span-7">
          <ArticleCover article={lead} className="aspect-[3/2]" sizes="(min-width: 1024px) 58vw, 100vw" />
          <h3 className="font-display t-sub mt-6 max-w-[26ch] group-hover:underline">{lead.title}</h3>
          <p className="mt-3 max-w-[60ch]">{lead.excerpt}</p>
        </Link>
        <div className="grid content-start gap-6 lg:col-span-5">
          {rest.map((article) => (
            <Link key={article.id} href={`/articles/${article.slug}`} className="rise group grid content-start gap-5 sm:grid-cols-2">
              <ArticleCover article={article} className="aspect-[4/3]" sizes="(min-width: 1024px) 20vw, 100vw" />
              <div>
                <h3 className="text-xl font-semibold leading-snug group-hover:underline">{article.title}</h3>
                <p className="mt-2 text-soft">{article.readingTimeMin} minute read</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

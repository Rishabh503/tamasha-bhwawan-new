import Link from "next/link";
import { siteConfig } from "../../data/metaData";
import ArticleActions from "./ArticleActions";
import ArticleAudioPlayer from "./ArticleAudioPlayer";
import ArticleContentRenderer, { extractHeadings } from "./ArticleContentRenderer";
import ArticleCover from "./ArticleCover";

export default function ArticleReader({ article, related }) {
  const headings = extractHeadings(article.content).filter(({ level }) => level === 2);
  const published = new Date(article.createdAt).toLocaleDateString("en-IN", {
    day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata",
  });

  return (
    <>
      <article>
        <header className="grid bg-mineral lg:grid-cols-12">
          <div className="wrap flex flex-col justify-between gap-10 py-8 lg:col-span-7 lg:py-14">
            <Link href="/articles" className="link self-start font-semibold">All articles</Link>
            <div>
              <h1 className="font-display t-head">{article.title}</h1>
              {article.excerpt && <p className="t-lead mt-6 max-w-[56ch]">{article.excerpt}</p>}
              <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2">
                <p>
                  {article.authorName}. <time dateTime={article.createdAt}>{published}</time>.{" "}
                  {article.readingTimeMin || 5} minute read.
                </p>
                <ArticleActions slug={article.slug} />
              </div>
            </div>
          </div>
          <ArticleCover article={article} priority className="aspect-[4/3] lg:col-span-5 lg:aspect-auto lg:min-h-[34rem]" sizes="(min-width: 1024px) 42vw, 100vw" />
        </header>

        <div className="wrap grid gap-10 py-12 lg:grid-cols-12 lg:py-20">
          <aside className="lg:col-span-4">
            {headings.length > 0 && (
              <nav aria-label="In this article" className="lg:sticky lg:top-28">
                <h2 className="text-xl font-semibold">In this article</h2>
                <ul className="mt-3">
                  {headings.map(({ id, title }) => (
                    <li key={id}><a href={`#${id}`} className="block max-w-[34ch] py-1.5 hover:underline">{title}</a></li>
                  ))}
                </ul>
              </nav>
            )}
          </aside>

          <div className="max-w-[70ch] lg:col-span-8">
            {article.audioUrl && (
              <ArticleAudioPlayer audioUrl={article.audioUrl} title={article.title} durationSec={article.audioDuration} />
            )}
            <ArticleContentRenderer content={article.content} />

            {article.authorBio && (
              <div className="mt-14 bg-panel p-6">
                <h2 className="text-xl font-semibold">{article.authorName}</h2>
                {article.authorRole && <p className="mt-1 text-soft">{article.authorRole}</p>}
                <p className="mt-3">{article.authorBio}</p>
              </div>
            )}
          </div>
        </div>
      </article>

      <section className="on-dark bg-night">
        <div className="wrap flex flex-wrap items-center justify-between gap-8 py-14 lg:py-20">
          <h2 className="font-display t-head">Learn this with a teacher</h2>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link className="btn" href="/courses">See the courses</Link>
            <a className="link font-semibold" href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="wrap section">
          <h2 className="font-display t-head">Read next</h2>
          <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <li key={item.id}>
                <Link href={`/articles/${item.slug}`} className="group block">
                  <ArticleCover article={item} className="aspect-[4/3]" sizes="(min-width: 1024px) 25vw, 50vw" />
                  <h3 className="mt-4 text-xl font-semibold leading-snug group-hover:underline">{item.title}</h3>
                  <p className="mt-2 text-soft">{item.readingTimeMin || 5} minute read</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

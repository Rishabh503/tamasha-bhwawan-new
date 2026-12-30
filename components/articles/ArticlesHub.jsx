import Link from "next/link";
import ArticleCover from "./ArticleCover";

const date = (value) =>
  new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });

const Meta = ({ article }) => (
  <p className="mt-3 text-soft">
    {article.category}. {date(article.createdAt)}. {article.readingTimeMin || 5} minute read.
  </p>
);

// Server component: articles arrive in the HTML and search is a plain GET form.
export default function ArticlesHub({ articles, searchQuery }) {
  const [lead, ...rest] = searchQuery ? [null, ...articles] : articles;

  return (
    <div className="wrap pb-24 pt-10 lg:pb-36 lg:pt-16">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p lang="hi" className="font-display t-head hindi">शास्त्र</p>
          <h1 className="font-display t-hero">Articles on raga and theory</h1>
        </div>
        <form action="/articles" role="search" className="flex lg:col-span-5">
          <input
            type="search"
            name="search"
            aria-label="Search articles"
            defaultValue={searchQuery}
            placeholder="Search a raga, gharana or exam"
            className="field-input"
          />
          <button type="submit" className="btn">Search</button>
        </form>
      </div>

      {searchQuery && (
        <p className="t-lead mt-10">
          {articles.length === 0 ? "Nothing matches" : `${articles.length} found for`} “{searchQuery}”.{" "}
          <Link className="link" href="/articles">Show all articles</Link>
        </p>
      )}
      {!searchQuery && articles.length === 0 && <p className="t-lead mt-10">The first articles will appear here soon.</p>}

      {lead && (
        <Link href={`/articles/${lead.slug}`} className="group mt-12 grid bg-mineral lg:mt-16 lg:grid-cols-12">
          <ArticleCover article={lead} priority className="aspect-[3/2] lg:col-span-7 lg:aspect-auto lg:min-h-[30rem]" sizes="(min-width: 1024px) 58vw, 100vw" />
          <div className="flex flex-col justify-between gap-8 p-6 lg:col-span-5 lg:p-10">
            <h2 className="font-display t-sub group-hover:underline lg:text-5xl">{lead.title}</h2>
            <div>
              <p className="t-lead">{lead.excerpt}</p>
              <p className="mt-4">{date(lead.createdAt)}. {lead.readingTimeMin || 5} minute read.</p>
            </div>
          </div>
        </Link>
      )}

      <div className="mt-14 grid gap-x-6 gap-y-14 lg:mt-20 lg:grid-cols-2">
        {rest.map((article) => (
          <Link key={article.id} href={`/articles/${article.slug}`} className="rise group grid content-start gap-5 sm:grid-cols-5">
            <ArticleCover article={article} className="aspect-[4/3] sm:col-span-2 sm:aspect-[4/5]" sizes="(min-width: 1024px) 20vw, (min-width: 640px) 40vw, 100vw" />
            <div className="sm:col-span-3">
              <h2 className="text-2xl font-semibold leading-tight group-hover:underline">{article.title}</h2>
              <p className="mt-3">{article.excerpt}</p>
              <Meta article={article} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

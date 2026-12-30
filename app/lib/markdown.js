import { getArticle, listArticles } from "./content";
import { aboutFaqs, homeFaqs } from "../../data/faq";
import { programmes } from "../../data/programmes";
import {
  absoluteUrl,
  aboutPageMetadata,
  articlesPageMetadata,
  contactPageMetadata,
  coursesPageMetadata,
  homePageMetadata,
  productPageMetadata,
  siteConfig,
} from "../../data/metaData";

const heading = (metadata) => `# ${metadata.title.absolute}\n\n${metadata.description}`;
const faqs = (items) =>
  `## Frequently asked questions\n\n${items
    .map(({ question, answer }) => `### ${question}\n\n${answer}`)
    .join("\n\n")}`;
const courses = () =>
  programmes
    .map(
      (p) =>
        `## ${p.title}\n\n${p.desc}\n\n- Level: ${p.level}\n- Schedule: ${p.duration}\n${p.features
          .map((f) => `- ${f}`)
          .join("\n")}\n\n[Enrol](${p.enrollLink})`
    )
    .join("\n\n");
const contact = `## Contact

- Phone and WhatsApp: ${siteConfig.phone}
- Email: ${siteConfig.email}
- Location: Delhi, India, and online
- Hours (IST): Monday to Friday 9:00-21:00, Saturday 9:00-18:00, Sunday 9:00-16:00`;

export async function articleLinks() {
  const articles = await listArticles();
  return articles
    .map((a) => `- [${a.title}](${absoluteUrl(`/articles/${a.slug}`)}): ${a.excerpt || a.category}`)
    .join("\n");
}

const pages = {
  "/": async () => [heading(homePageMetadata), courses(), faqs(homeFaqs), contact],
  "/about": async () => [heading(aboutPageMetadata), faqs(aboutFaqs), contact],
  "/contact": async () => [heading(contactPageMetadata), contact],
  "/courses": async () => [heading(coursesPageMetadata), courses(), contact],
  "/product": async () => [
    heading(productPageMetadata),
    `Order on WhatsApp: https://wa.me/${siteConfig.phone.slice(1)}`,
  ],
  "/articles": async () => [heading(articlesPageMetadata), await articleLinks()],
};

// Returns null when the page does not exist.
export async function renderMarkdown(path) {
  if (Object.hasOwn(pages, path)) return `${(await pages[path]()).join("\n\n")}\n`;

  const slug = path.match(/^\/articles\/([^/]+)$/)?.[1];
  const article = slug && (await getArticle(decodeURIComponent(slug)));
  if (!article) return null;
  return `# ${article.title}\n\nBy ${article.authorName}. Updated ${article.updatedAt.slice(0, 10)}.\n\n${
    article.excerpt || ""
  }\n\n${article.content}\n`;
}

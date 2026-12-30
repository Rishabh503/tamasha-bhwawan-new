import { cache } from "react";
import prisma from "./prisma";

const toPlain = (value) => JSON.parse(JSON.stringify(value));

const cardFields = {
  id: true,
  slug: true,
  title: true,
  excerpt: true,
  category: true,
  coverImage: true,
  audioUrl: true,
  authorName: true,
  readingTimeMin: true,
  createdAt: true,
  updatedAt: true,
};

export async function listArticles({ search = "", take } = {}) {
  const contains = { contains: search, mode: "insensitive" };
  const articles = await prisma.article.findMany({
    where: {
      isPublished: true,
      ...(search && {
        OR: [
          { title: contains },
          { excerpt: contains },
          { content: contains },
          { authorName: contains },
        ],
      }),
    },
    select: cardFields,
    orderBy: { createdAt: "desc" },
    take,
  });
  return toPlain(articles);
}

// cache() lets generateMetadata and the page share one query per request.
export const getArticle = cache(async (slug) => {
  const article = await prisma.article.findFirst({ where: { slug, isPublished: true } });
  return article && toPlain(article);
});

export async function getRelatedArticles(article) {
  const related = await prisma.article.findMany({
    where: {
      isPublished: true,
      id: { not: article.id },
      OR: [{ category: article.category }, { tags: { hasSome: article.tags } }],
    },
    select: cardFields,
    orderBy: { views: "desc" },
    take: 4,
  });
  return toPlain(related);
}

export async function listCourses() {
  const courses = await prisma.course.findMany({
    where: { isPublished: true },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      title: true,
      description: true,
      imageUrl: true,
      price: true,
      _count: { select: { chapters: true } },
    },
  });
  return toPlain(courses);
}

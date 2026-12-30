// Central SEO configuration: site facts, page metadata and JSON-LD builders.
// Only state facts that are also visible on the site.
import { programmes } from "./programmes";

export const siteConfig = {
  siteName: "Tamasha Bhawan",
  siteUrl: "https://www.tamashabhawan.com",
  description:
    "Hindustani classical music academy in Delhi. Learn classical vocal online or in person, and prepare for Gandharva Mahavidyalaya and UGC NET Music exams.",
  logo: "https://res.cloudinary.com/dhe9p6bo0/image/upload/v1745699335/WhatsApp_Image_2025-04-27_at_01.46.00_31d81b70-removebg-preview_riv0f9.png",
  phone: "+919310395103",
  email: "tamashabhawan@gmail.com",
  whatsapp: "https://wa.me/919310395103",
  admissionForm: "https://forms.gle/DMSC7CvMzZvCq8feA",
  sameAs: [
    "https://www.youtube.com/@TamashaBhawanMusic",
    "https://t.me/tamashabhawanmusic",
  ],
};

export const absoluteUrl = (path = "/") =>
  path === "/" ? siteConfig.siteUrl : new URL(path, siteConfig.siteUrl).toString();

const defaultImage = {
  url: "/images/og-default.jpg",
  width: 1200,
  height: 630,
  alt: "Tanpura and swaralipi manuscripts at Tamasha Bhawan",
};

// Every page declares its own canonical. The root layout must not set one,
// otherwise pages without metadata claim to be duplicates of the homepage.
export function pageMetadata({ title, description, path, image, openGraph = {} }) {
  const images = [image ? { url: image, alt: title } : defaultImage];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: siteConfig.siteName,
      url: absoluteUrl(path),
      title,
      description,
      images,
      ...openGraph,
    },
    twitter: { card: "summary_large_image", title, description, images: [images[0].url] },
  };
}

export const globalMetadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: { default: siteConfig.siteName, template: "%s | Tamasha Bhawan" },
  description: siteConfig.description,
  creator: siteConfig.siteName,
  publisher: siteConfig.siteName,
  robots: { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
};

export const homePageMetadata = pageMetadata({
  title: "Hindustani Classical Music Classes in Delhi | Tamasha Bhawan",
  description: siteConfig.description,
  path: "/",
});

export const aboutPageMetadata = pageMetadata({
  title: "About Our Delhi Music Academy | Tamasha Bhawan",
  description:
    "How Tamasha Bhawan teaches Hindustani classical vocal in the Guru-Shishya tradition, how admission works, and answers to common questions about classes.",
  path: "/about",
});

export const contactPageMetadata = pageMetadata({
  title: "Contact Tamasha Bhawan | Music Classes in Delhi",
  description:
    "Ask about admissions, online or Delhi classes, and exam preparation. Call or WhatsApp +91 93103 95103, or email Tamasha Bhawan.",
  path: "/contact",
});

export const coursesPageMetadata = pageMetadata({
  title: "Classical Vocal & Music Exam Courses | Tamasha Bhawan",
  description:
    "Compare Tamasha Bhawan's courses: classical vocal from Prarambhik to Visharad for Gandharva exams, and light classical training in thumri, dadra and ghazal.",
  path: "/courses",
});

export const articlesPageMetadata = pageMetadata({
  title: "Raga, Gharana & Music Theory Articles | Tamasha Bhawan",
  description:
    "Read articles on Hindustani ragas, the 22 shrutis, gharana traditions and Sangeet Ratnakar, written for vocal students and UGC NET Music aspirants.",
  path: "/articles",
});

export const productPageMetadata = pageMetadata({
  title: "Riyaz Planner: 90-Day Music Practice Journal | Tamasha Bhawan",
  description:
    "A5 practice journal for Indian classical vocalists with 90 days of structured riyaz, daily logs, goal setting and 30+ paltas. ₹999, excluding shipping.",
  path: "/product",
  image: "/planner.jpg",
});

const orgId = `${siteConfig.siteUrl}/#organization`;
const websiteId = `${siteConfig.siteUrl}/#website`;

// Sitewide entity graph.
export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["EducationalOrganization", "LocalBusiness"],
      "@id": orgId,
      name: siteConfig.siteName,
      url: siteConfig.siteUrl,
      logo: siteConfig.logo,
      image: absoluteUrl(defaultImage.url),
      description: siteConfig.description,
      telephone: siteConfig.phone,
      email: siteConfig.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Delhi",
        addressCountry: "IN",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "21:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "09:00",
          closes: "18:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Sunday",
          opens: "09:00",
          closes: "16:00",
        },
      ],
      knowsAbout: [
        "Hindustani classical music",
        "Khayal",
        "Raga",
        "UGC NET Music",
        "Akhil Bharatiya Gandharva Mahavidyalaya Mandal examinations",
      ],
      sameAs: siteConfig.sameAs,
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteConfig.siteUrl,
      name: siteConfig.siteName,
      inLanguage: "en-IN",
      publisher: { "@id": orgId },
    },
  ],
};

export function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(items, path) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${absoluteUrl(path)}#faq`,
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

export const coursesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: programmes.map((programme, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Course",
      "@id": `${absoluteUrl("/courses")}#${programme.id}`,
      url: `${absoluteUrl("/courses")}#${programme.id}`,
      name: programme.title,
      description: programme.desc,
      educationalLevel: programme.level,
      provider: { "@id": orgId },
    },
  })),
};

export const productJsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Riyaz Planner",
  description:
    "A5 music practice journal for Indian classical vocalists with 90 days of structured practice planning.",
  image: [absoluteUrl("/planner.jpg"), absoluteUrl("/planner2.jpg")],
  brand: { "@type": "Brand", name: siteConfig.siteName },
  offers: {
    "@type": "Offer",
    url: absoluteUrl("/product"),
    price: "999",
    priceCurrency: "INR",
    seller: { "@id": orgId },
  },
};

export function articleJsonLd(article) {
  const url = absoluteUrl(`/articles/${article.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: article.title,
    description: article.excerpt || article.title,
    image: absoluteUrl(article.coverImage || defaultImage.url),
    datePublished: article.createdAt,
    dateModified: article.updatedAt,
    author:
      article.authorName === siteConfig.siteName
        ? { "@id": orgId }
        : { "@type": "Person", name: article.authorName },
    publisher: { "@id": orgId },
    isPartOf: { "@id": websiteId },
    mainEntityOfPage: url,
    articleSection: article.category,
    keywords: article.tags,
    inLanguage: "en-IN",
  };
}

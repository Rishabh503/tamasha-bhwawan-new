import { NextResponse } from "next/server";
import { clerkMiddleware } from "@clerk/nextjs/server";

// On a Clerk development key, clerkMiddleware answers every cookie-less HTML
// request with a 307 to *.clerk.accounts.dev. Crawlers keep no cookies, so they
// loop forever and nothing gets indexed. Public pages therefore only go through
// Clerk when the visitor already carries a Clerk session.
const withClerk = clerkMiddleware();

const NEEDS_CLERK =
  /^\/(?:api|trpc|admin|onboarding|sign-in|live-quiz\/[^/]+\/[^/]+|courses\/[^/]+\/enroll)(?:\/|$)/;
const NEVER_CLERK =
  /^\/(?:robots\.txt|sitemap\.xml|llms\.txt|openapi\.json|manifest\.webmanifest|\.well-known\/.*|api\/articles(?:\/.*)?|api\/markdown(?:\/.*)?)$/;
const HAS_MARKDOWN =
  /^\/(?:|about|contact|courses|product|articles|articles\/[^/]+)$/;

function hasClerkState(req) {
  return (
    req.cookies.getAll().some(
      ({ name }) => name.startsWith("__session") || name.startsWith("__client_uat")
    ) || [...req.nextUrl.searchParams.keys()].some((key) => key.startsWith("__clerk"))
  );
}

export default function proxy(req, event) {
  const { pathname } = req.nextUrl;

  // Agents can ask for Markdown with an Accept header or a .md suffix.
  if (req.method === "GET" || req.method === "HEAD") {
    const wantsSuffix = pathname.endsWith(".md");
    const page = wantsSuffix
      ? pathname.replace(/\.md$/, "").replace(/^\/index$/, "/")
      : pathname;
    const wantsMarkdown =
      wantsSuffix || (req.headers.get("accept") || "").includes("text/markdown");
    if (wantsMarkdown && HAS_MARKDOWN.test(page)) {
      return NextResponse.rewrite(new URL(`/api/markdown${page}`, req.url));
    }
  }

  if (NEVER_CLERK.test(pathname)) return NextResponse.next();
  if (NEEDS_CLERK.test(pathname) || hasClerkState(req)) return withClerk(req, event);
  return NextResponse.next();
}

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};

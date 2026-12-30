import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="wrap grid min-h-[70vh] content-center bg-haldi py-16">
      <h1 className="font-display t-hero">Page not found</h1>
      <p className="t-lead mt-6">This page has moved or never existed. Try one of these.</p>
      <nav aria-label="Suggested pages" className="t-lead mt-8 flex flex-wrap gap-8 font-semibold">
        <Link className="link" href="/">Home</Link>
        <Link className="link" href="/courses">Courses</Link>
        <Link className="link" href="/articles">Articles</Link>
        <Link className="link" href="/contact">Contact</Link>
      </nav>
    </div>
  );
}

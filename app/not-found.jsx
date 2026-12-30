import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="min-h-[70vh] dark-velvet-bg text-white flex flex-col items-center justify-center text-center p-6">
      <h1 className="font-cinzel text-3xl font-bold text-[#f5e6a8]">Page not found</h1>
      <p className="font-cormorant text-xl mt-3">This page has moved or never existed.</p>
      <nav aria-label="Suggested pages" className="flex flex-wrap justify-center gap-6 mt-6 font-cinzel text-sm underline">
        <Link href="/">Home</Link>
        <Link href="/courses">Courses</Link>
        <Link href="/articles">Articles</Link>
        <Link href="/contact">Contact</Link>
      </nav>
    </div>
  );
}

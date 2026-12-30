"use client";

import { useEffect, useState } from "react";

export default function ArticleActions({ slug }) {
  const [copied, setCopied] = useState(false);

  // The article API counts a view on every read.
  useEffect(() => {
    fetch(`/api/articles/${slug}`).catch(() => {});
  }, [slug]);

  const copyLink = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <button type="button" onClick={copyLink} className="link min-h-11 cursor-pointer font-semibold" aria-live="polite">
      {copied ? "Link copied" : "Copy link"}
    </button>
  );
}

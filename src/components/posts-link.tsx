"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";

const POSTS_ID = "posts";

// behavior "auto" follows the CSS scroll-behavior (smooth unless reduced motion is preferred).
function scrollToPosts() {
  document.getElementById(POSTS_ID)?.scrollIntoView({ block: "start" });
}

/**
 * Link to the home page's posts section. On the home page it scrolls there smoothly;
 * from any other page it navigates home, and <ScrollToHash> brings the section into view.
 */
export function PostsLink({ className, children }: { className?: string; children: ReactNode }) {
  const pathname = usePathname(); // excludes basePath

  return (
    <Link
      href={`/#${POSTS_ID}`}
      className={className}
      onClick={(e) => {
        if (pathname !== "/") return;
        e.preventDefault();
        scrollToPosts();
        history.replaceState(null, "", `#${POSTS_ID}`);
      }}
    >
      {children}
    </Link>
  );
}

/** On mount, scroll to the element named by the URL hash (e.g. arriving at /#posts). */
export function ScrollToHash() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView({ block: "start" });
  }, []);
  return null;
}

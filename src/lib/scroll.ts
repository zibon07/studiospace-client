import type { MouseEvent } from "react";

export function handleAnchorClick(
  e: MouseEvent,
  href: string,
  pathname: string
) {
  if (pathname !== "/") return; // on other pages, let the link navigate normally

  if (href === "/") {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  if (href.startsWith("/#")) {
    e.preventDefault();
    document
      .getElementById(href.slice(2))
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.pushState(null, "", href);
  }
}
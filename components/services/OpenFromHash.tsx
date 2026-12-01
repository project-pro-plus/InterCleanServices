"use client";

import { useEffect } from "react";

/**
 * Opens the <details> element whose id matches the URL hash (e.g. links from
 * the header dropdown such as /services/sofa-cleaning#leather-sofa-cleaning).
 * Without JavaScript the accordion still works; it just starts closed.
 */
export function OpenFromHash() {
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const el = document.getElementById(id);
      if (el instanceof HTMLDetailsElement) {
        el.open = true;
        requestAnimationFrame(() => el.scrollIntoView({ block: "start" }));
      }
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
  return null;
}

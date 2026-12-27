"use client";
import { useEffect } from "react";
export default function Interactions() {
  useEffect(() => {
    // Native anchors perform full document navigation, as in the original site.
    // Guard against duplicate listeners in React development Strict Mode.
    const root = document.querySelector('.page-shell');
    if (!root || root.hasAttribute('data-interactions-loaded')) return;
    root.setAttribute('data-interactions-loaded', 'true');
    const page = window.location.pathname.replace(/^\/|\/$/g, '') || 'index';
    const script = document.createElement('script');
    script.src = `/${page}-interactions.js`;
    document.body.appendChild(script);
  }, []);
  return null;
}

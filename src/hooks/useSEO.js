import { useEffect } from "react";

/**
 * useSEO — dynamically updates document head for SPA per-route SEO.
 * Google renders JS, so these tags are picked up for indexing.
 *
 * Usage:
 *   useSEO({ title, description, path: "/projects", jsonLd: {...} });
 */
const SITE_NAME = "DEV × AYAN";
const BASE_URL = "https://arian00001.site";
const DEFAULT_IMAGE = "https://media.base44.com/images/public/6a619a243cbfece61b031356/dd749e0e4_Picsart_26-07-21_19-12-29-913.png";

function setMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export default function useSEO({ title, description, path = "/", image, jsonLd, type = "website" }) {
  useEffect(() => {
    const fullTitle = title ? `${title} — ${SITE_NAME}` : `${SITE_NAME} — Full Stack Developer & Creative Coder`;
    const desc = description || "Ariyan Ahamed Ayan — full stack developer & creative coder from Bangladesh. Explore modern React, Node.js & Three.js projects at arian00001.site.";
    const url = `${BASE_URL}${path}`;
    const img = image || DEFAULT_IMAGE;

    document.title = fullTitle;

    setMeta("name", "title", fullTitle);
    setMeta("name", "description", desc);
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", desc);
    setMeta("property", "og:url", url);
    setMeta("property", "og:type", type);
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("property", "og:image", img);
    setMeta("name", "twitter:title", fullTitle);
    setMeta("name", "twitter:description", desc);
    setMeta("name", "twitter:image", img);

    setLink("canonical", url);

    // JSON-LD — remove any prior dynamic block, then inject fresh
    const existing = document.getElementById("dynamic-jsonld");
    if (existing) existing.remove();
    if (jsonLd) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = "dynamic-jsonld";
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
  }, [title, description, path, image, jsonLd, type]);
}
import { useEffect } from "react";

import { COMPANY_NAME, SITE_URL } from "../../utils/constants";

interface SeoHeadProps {
  title: string;
  description: string;
  path?: string;
}

function setMetaTag(selector: string, attribute: "name" | "property", key: string, content: string) {
  let element = document.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

function SeoHead({ title, description, path = "/" }: SeoHeadProps) {
  useEffect(() => {
    const fullTitle = title.includes(COMPANY_NAME)
      ? title
      : `${title} | ${COMPANY_NAME}`;
    const canonicalUrl = `${SITE_URL}${path === "/" ? "/" : path}`;

    document.title = fullTitle;

    setMetaTag('meta[name="description"]', "name", "description", description);
    setMetaTag('meta[property="og:title"]', "property", "og:title", fullTitle);
    setMetaTag('meta[property="og:description"]', "property", "og:description", description);
    setMetaTag('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', "name", "twitter:title", fullTitle);
    setMetaTag('meta[name="twitter:description"]', "name", "twitter:description", description);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [title, description, path]);

  return null;
}

export default SeoHead;

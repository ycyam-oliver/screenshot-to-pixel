import { useEffect } from "react";

interface PageMetaProps {
  title: string;
  description: string;
  /** Sets og:/twitter: tags; leave off for private pages. */
  social?: { title: string; description: string };
  noindex?: boolean;
}

function setMeta(attr: "name" | "property", key: string, content: string | null) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (content === null) {
    tag?.remove();
    return;
  }
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.content = content;
}

/**
 * Per-page <head> tags for the client-side router. index.html holds the defaults that link
 * previews and crawlers see; this updates them as the visitor moves between pages.
 */
export function PageMeta({ title, description, social, noindex = false }: PageMetaProps) {
  const socialTitle = social?.title;
  const socialDescription = social?.description;

  useEffect(() => {
    document.title = title;
    setMeta("name", "description", description);
    if (socialTitle !== undefined) setMeta("property", "og:title", socialTitle);
    if (socialDescription !== undefined) setMeta("property", "og:description", socialDescription);
    setMeta("name", "robots", noindex ? "noindex" : null);
  }, [title, description, socialTitle, socialDescription, noindex]);

  return null;
}

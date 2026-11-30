import { useEffect } from "react";

export const siteOrigin = "https://mangopos.do";

type PageMetaProps = {
  title: string;
  description: string;
  /** Ruta canónica, por ejemplo "/precios". */
  path: string;
};

const setMeta = (selector: string, attribute: "content" | "href", value: string) => {
  document.head.querySelector(selector)?.setAttribute(attribute, value);
};

/** Título, descripción y enlace canónico de cada página de la SPA. */
export default function PageMeta({ title, description, path }: PageMetaProps) {
  useEffect(() => {
    const url = `${siteOrigin}${path}`;
    document.title = title;
    setMeta('meta[name="description"]', "content", description);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);
  }, [title, description, path]);

  return null;
}

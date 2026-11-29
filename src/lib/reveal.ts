const SELECTOR = ".reveal, .reveal-stagger";

/**
 * Aparición al llegar con el scroll: cada bloque con `.reveal` (o los hijos de `.reveal-stagger`)
 * entra una sola vez, con su propio tiempo, en vez de seguir paso a paso la rueda del mouse.
 * También vigila el contenido que llega después (páginas que cargan al visitarlas).
 * Con "reducir movimiento" o sin IntersectionObserver no hace nada y todo se ve desde el inicio.
 */
export function startReveal(): () => void {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) return () => {};

  const root = document.documentElement;
  root.classList.add("reveal-ready");

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -40px 0px", threshold: 0 },
  );

  const watch = (node: Element | Document) => {
    if (node instanceof Element && node.matches(SELECTOR)) io.observe(node);
    node.querySelectorAll(SELECTOR).forEach((element) => io.observe(element));
  };

  watch(document);
  const mo = new MutationObserver((records) => {
    for (const record of records) {
      record.addedNodes.forEach((node) => {
        if (node instanceof Element) watch(node);
      });
    }
  });
  mo.observe(document.body, { childList: true, subtree: true });

  return () => {
    io.disconnect();
    mo.disconnect();
    root.classList.remove("reveal-ready");
  };
}

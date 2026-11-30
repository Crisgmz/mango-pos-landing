import { getShot, type ShotName } from "@/content/shots";

type ShotProps = {
  name: ShotName;
  alt: string;
  /** Ancho que ocupa la imagen en pantalla, para que el navegador elija 800 o 1600 px. */
  sizes?: string;
  /** Solo para la imagen principal visible al cargar (LCP). */
  priority?: boolean;
  className?: string;
};

export default function Shot({ name, alt, sizes = "(min-width: 1024px) 50vw, 100vw", priority = false, className }: ShotProps) {
  const shot = getShot(name);
  // React 18 no reconoce fetchPriority en camelCase; el atributo en minúscula llega tal cual al DOM.
  const priorityAttrs = priority ? { fetchpriority: "high" } : { loading: "lazy" as const };

  return (
    <picture className="contents">
      <source type="image/avif" srcSet={`${shot.avifSmall} 800w, ${shot.avif} 1600w`} sizes={sizes} />
      <img
        alt={alt}
        className={className}
        decoding="async"
        height={shot.height}
        src={shot.jpg}
        width={shot.width}
        {...priorityAttrs}
      />
    </picture>
  );
}

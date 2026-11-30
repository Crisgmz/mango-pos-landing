import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Shot from "@/components/Shot";
import { getFeatureBySlug, improvedFeatures, newFeatures, type Feature } from "@/content/features";

// Cada tarjeta amplía su captura hacia la parte que importa (zoom y punto de anclaje).
const tileCrops: { slug: string; zoom: number; origin: string }[] = [
  { slug: "kds-cocina", zoom: 1.12, origin: "0% 0%" },
  { slug: "facturacion-electronica", zoom: 1.1, origin: "50% 40%" },
  { slug: "caja-y-cobros", zoom: 1.1, origin: "50% 30%" },
  { slug: "historial-de-ventas", zoom: 1.1, origin: "0% 0%" },
  { slug: "inventario-avanzado", zoom: 1.06, origin: "0% 0%" },
  { slug: "reportes", zoom: 1.06, origin: "0% 0%" },
];

type ShowcaseFeature = Feature & { image: NonNullable<Feature["image"]> };

const tiles = tileCrops.flatMap((crop) => {
  const feature = getFeatureBySlug(crop.slug);
  return feature?.image ? [{ ...crop, feature: feature as ShowcaseFeature }] : [];
});

const tileSlugs = new Set(tiles.map((tile) => tile.feature.slug));
const moreNew = newFeatures.filter((feature) => !tileSlugs.has(feature.slug));
const moreImproved = improvedFeatures.filter((feature) => !tileSlugs.has(feature.slug));

const chipGroups = [
  { id: "tambien-nuevo", title: "También es nuevo", items: moreNew },
  { id: "tambien-mejorado", title: "Y llega mejorado", items: moreImproved },
];

export default function WhatsNewSection() {
  return (
    <section id="novedades" aria-labelledby="novedades-titulo" className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-3xl text-center">
          <h2 id="novedades-titulo" className="text-3xl font-heading font-bold leading-tight text-foreground sm:text-4xl">
            Una caja <span className="text-primary">más rápida</span> y un negocio <span className="text-success">más ordenado</span>
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            La nueva versión de MangoPOS trae mejoras para el salón, la cocina y la caja, y suma contabilidad, nómina y franquicias en el panel.
          </p>
        </div>

        <ul className="reveal-stagger mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tiles.map(({ feature, zoom, origin }) => (
            <li key={feature.slug}>
              <Link
                to={`/funciones/${feature.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[28px] bg-secondary transition-[background-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] hover:bg-primary/5 hover:shadow-[0_24px_48px_-28px_rgba(15,23,42,0.35)] motion-safe:hover:-translate-y-1"
              >
                <div className="aspect-[16/10] px-6 pt-6 sm:px-7 sm:pt-7">
                  <div className="h-full overflow-hidden rounded-t-[14px] bg-white shadow-[0_10px_30px_-14px_rgba(15,23,42,0.35)]">
                    <div className="tile-zoom parallax parallax-soft h-full w-full" style={{ "--zoom": zoom, transformOrigin: origin } as CSSProperties}>
                      <Shot
                        alt={feature.alt}
                        className="h-full w-full object-cover object-left-top"
                        name={feature.image}
                        sizes="(min-width: 1024px) 560px, (min-width: 640px) 70vw, 140vw"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="flex flex-wrap items-center gap-2 text-xl font-heading font-bold text-foreground">
                    {feature.shortTitle}
                    {feature.badge && (
                      <span className="rounded-full bg-success/10 px-2.5 py-0.5 font-body text-xs font-semibold text-[#15803d]">{feature.badge}</span>
                    )}
                  </h3>
                  <p className="mt-2 flex-1 leading-relaxed text-muted-foreground">{feature.shortDescription}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-foreground group-hover:text-primary">
                    Ver cómo funciona <ArrowRight className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        {chipGroups.map((group, index) => (
          <div key={group.id} className={`reveal flex flex-wrap items-center justify-center gap-2.5 ${index === 0 ? "mt-10" : "mt-4"}`}>
            <h3 id={group.id} className="mr-1 font-heading font-semibold text-foreground">{group.title}</h3>
            <ul aria-labelledby={group.id} className="contents">
              {group.items.map((feature) => (
                <li key={feature.slug}>
                  <Link
                    to={`/funciones/${feature.slug}`}
                    className="inline-flex min-h-11 items-center rounded-full border border-border px-4 text-sm font-medium text-foreground transition-[border-color,background-color,transform] duration-200 hover:border-foreground hover:bg-secondary active:scale-[0.97]"
                  >
                    {feature.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

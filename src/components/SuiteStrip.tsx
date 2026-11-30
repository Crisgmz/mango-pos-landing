import { Link } from "react-router-dom";
import { getFeatureBySlug } from "@/content/features";
import { suiteItems, suitePlatforms } from "@/content/suite";

// Franja bajo el hero: el paquete completo de un vistazo, con el ícono de cada función.
const items = suiteItems.flatMap((item) => {
  const feature = getFeatureBySlug(item.slug);
  return feature ? [{ ...item, Icon: feature.icon }] : [];
});

export default function SuiteStrip() {
  return (
    <section aria-labelledby="paquete-titulo" className="bg-background py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 id="paquete-titulo" className="reveal text-center text-2xl font-heading font-bold leading-tight text-foreground sm:text-3xl">
          Todo incluido en <span className="text-primary">un solo sistema</span>
        </h2>

        <ul className="reveal-stagger mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {items.map(({ slug, title, text, Icon }) => (
            <li key={slug}>
              <Link
                to={`/funciones/${slug}`}
                className="group flex h-full flex-col rounded-[20px] bg-secondary p-4 transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.25,1,0.5,1)] hover:bg-primary/5 active:scale-[0.98] motion-safe:hover:-translate-y-0.5 sm:p-5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-background text-primary shadow-[0_2px_8px_rgba(15,23,42,0.06)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="mt-3 font-heading font-semibold text-foreground group-hover:text-primary">{title}</span>
                <span className="mt-1 text-[13px] leading-snug text-muted-foreground">{text}</span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="reveal mt-6 text-center text-sm text-muted-foreground">{suitePlatforms}</p>
      </div>
    </section>
  );
}

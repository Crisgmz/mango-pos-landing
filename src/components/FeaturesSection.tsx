import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Shot from "@/components/Shot";
import { featureGroups } from "@/content/features";
import { switchTab } from "@/lib/tabTransition";

const groups = Object.values(featureGroups);

export default function FeaturesSection() {
  const [activeGroup, setActiveGroup] = useState(0);
  const group = groups[activeGroup];
  const preview = group.items.find((item) => item.image);

  // Cambio de pestaña con transición de vista donde exista; si no, cambia al instante.
  const selectGroup = (index: number) => {
    if (index === activeGroup) return;
    switchTab("funciones", index > activeGroup ? "forward" : "back", () => setActiveGroup(index));
  };

  return (
    <section id="caracteristicas" aria-labelledby="funciones-titulo" className="bg-background py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-3xl text-center">
          <h2 id="funciones-titulo" className="text-3xl font-heading font-bold text-foreground sm:text-4xl">
            Todo lo que necesitas para <span className="text-[#f97316]">operar</span> y <span className="text-[#22c55e]">crecer</span>
          </h2>
          <p className="mt-4 font-body leading-relaxed text-muted-foreground">
            Del salón y la cocina al inventario y la administración, descubre las herramientas que acompañan tu negocio.
          </p>
        </div>

        <div className="mt-9 flex flex-wrap justify-center gap-2" role="group" aria-label="Categorías de funciones">
          {groups.map((item, index) => (
            <button
              key={item.title}
              type="button"
              aria-pressed={activeGroup === index}
              onClick={() => selectGroup(index)}
              className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${activeGroup === index ? "border-success bg-success text-white" : "border-border bg-background text-foreground hover:border-success hover:text-success"}`}
            >
              {item.title}
            </button>
          ))}
        </div>

        <div className="tab-panel" aria-live="polite">
          {preview?.image && (
            <div className="mt-8 grid overflow-hidden rounded-[28px] border border-border bg-secondary/40 md:grid-cols-2 md:items-center">
              <div className="p-6 sm:p-8">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-success">{group.title}</span>
                <h3 className="mt-3 text-2xl font-heading font-bold">{preview.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{preview.description}</p>
                <Link to={`/funciones/${preview.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold hover:text-primary">
                  Explorar función <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="p-4 md:pl-0">
                <Shot
                  alt={preview.alt}
                  className="aspect-video w-full rounded-2xl border border-border bg-white object-cover object-left-top shadow-sm"
                  name={preview.image}
                  sizes="(min-width: 768px) 540px, 100vw"
                />
              </div>
            </div>
          )}

          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.items.map((feature) => {
              const Icon = feature.icon;
              return (
                <li key={feature.slug}>
                  <Link
                    to={`/funciones/${feature.slug}`}
                    className="group flex h-full min-h-44 flex-col rounded-2xl border border-border bg-secondary/30 p-6 transition-[border-color,box-shadow,transform] duration-200 hover:border-primary/40 hover:shadow-lg motion-safe:hover:-translate-y-1"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex items-center gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-primary">{feature.category}</span>
                        {feature.badge && (
                          <span className="rounded-full bg-success/10 px-2 py-0.5 text-[11px] font-semibold text-success">{feature.badge}</span>
                        )}
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-background text-success">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-heading font-bold text-foreground">{feature.shortTitle}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{feature.shortDescription}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-foreground group-hover:text-primary">
                      Conocer función <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">La disponibilidad de las funciones puede variar según el plan y la configuración del negocio.</p>
        <div className="mt-6 text-center">
          <Link to="/caracteristicas" className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary">
            Ver todas las características <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

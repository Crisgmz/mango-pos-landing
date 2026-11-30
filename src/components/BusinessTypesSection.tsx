import { useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Shot from "@/components/Shot";
import { businessTypes } from "@/content/businessTypes";
import { switchTab } from "@/lib/tabTransition";

const arrowSteps: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

export default function BusinessTypesSection() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (index: number, focus = false) => {
    if (focus) tabs.current[index]?.focus();
    if (index === active) return;
    switchTab("negocios", index > active ? "forward" : "back", () => setActive(index));
    tabs.current[index]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  // Pestañas con flechas, Inicio y Fin (patrón de pestañas de la WAI-ARIA).
  const onKeyDown = (index: number) => (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = businessTypes.length - 1;
    let next: number | null = null;
    if (event.key in arrowSteps) next = (index + arrowSteps[event.key] + businessTypes.length) % businessTypes.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    select(next, true);
  };

  return (
    <section id="negocios" aria-labelledby="negocios-titulo" className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-3xl text-center">
          <h2 id="negocios-titulo" className="text-3xl font-heading font-bold leading-tight text-foreground sm:text-4xl">
            Hecho para la forma en que trabaja <span className="text-primary">tu local</span>
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Tipos de negocio"
          className="-mx-4 mt-8 flex gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {businessTypes.map((type, index) => {
            const selected = index === active;
            return (
              <button
                key={type.id}
                ref={(element) => {
                  tabs.current[index] = element;
                }}
                id={`tipo-${type.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`panel-${type.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(index)}
                onKeyDown={onKeyDown(index)}
                className={`min-h-11 shrink-0 rounded-full border px-5 text-sm font-semibold transition-[color,background-color,border-color,transform] duration-200 active:scale-[0.97] ${
                  selected
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-background text-foreground hover:border-foreground"
                }`}
              >
                {type.label}
              </button>
            );
          })}
        </div>

        {businessTypes.map((type, index) => (
          <div
            key={type.id}
            id={`panel-${type.id}`}
            role="tabpanel"
            aria-labelledby={`tipo-${type.id}`}
            hidden={index !== active}
            className={`tab-panel mt-8 items-center gap-8 md:mt-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14 ${index === active ? "grid" : "hidden"}`}
          >
            <div className="rounded-[28px] bg-secondary p-4 sm:p-8 lg:p-12">
              <div className="parallax rounded-[16px] bg-neutral-900 p-1.5 shadow-[0_40px_70px_-40px_rgba(15,23,42,0.55)] sm:rounded-[22px] sm:p-2.5">
                <Shot
                  alt={type.alt}
                  className="h-auto w-full rounded-[10px] bg-white sm:rounded-[14px]"
                  name={type.image}
                  sizes="(min-width: 1024px) 600px, 92vw"
                />
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-heading font-bold leading-tight text-foreground sm:text-3xl">{type.title}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{type.description}</p>
              <ul className="mt-6 space-y-3">
                {type.points.map((point) => (
                  <li key={point} className="flex gap-3 text-foreground">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <Link to={`/funciones/${type.slug}`} className="group mt-7 inline-flex items-center gap-2 font-semibold text-foreground hover:text-primary">
                Ver cómo funciona <ArrowRight className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, BookOpen, Boxes, CloudOff, ListOrdered, Monitor, MousePointerClick, ShieldCheck, Smartphone, Users, type LucideIcon } from "lucide-react";
import OfflineDemo from "@/components/OfflineDemo";

const offlinePoints: { title: string; text: string; Icon: LucideIcon }[] = [
  {
    title: "Ninguna venta se pierde",
    text: "Todo queda guardado en el equipo antes de imprimir. Si se va la luz, la caja retoma donde estaba.",
    Icon: ShieldCheck,
  },
  {
    title: "Un toque, un cobro",
    text: "Si el cajero toca dos veces \"Pagar\", la venta se cobra una sola vez y no gasta otro e-NCF.",
    Icon: MousePointerClick,
  },
  {
    title: "Ningún número se repite",
    text: "Cada caja trabaja con su propio rango de e-NCF, así dos cajas nunca usan el mismo comprobante.",
    Icon: ListOrdered,
  },
];

const panelAreas = [
  { label: "Ventas", Icon: BarChart3 },
  { label: "Inventario", Icon: Boxes },
  { label: "Equipo", Icon: Users },
  { label: "Finanzas", Icon: BookOpen },
];

export default function PlatformHighlights() {
  return (
    <section aria-labelledby="plataforma-titulo" className="bg-secondary/60 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center">
          <h2 id="plataforma-titulo" className="text-3xl font-heading font-bold leading-tight sm:text-4xl">
            Más <span className="text-primary">control</span>, en cada <span className="text-success">momento</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            La caja trabaja aunque no haya internet, y el panel te mantiene cerca del negocio desde cualquier lugar.
          </p>
        </div>

        <div className="mt-10 grid gap-5">
          <article id="sin-internet" className="reveal grid items-center gap-8 overflow-hidden rounded-[28px] border border-border bg-background p-6 sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12 lg:p-10">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <CloudOff className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-primary">Vende sin internet</p>
              <h3 className="mt-3 text-2xl font-heading font-bold leading-tight sm:text-3xl">Se cae el internet. Tu caja sigue.</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Cada caja guarda todo en el equipo. Las cajas del mismo local se hablan por la red del local, y la nube se pone al día sola cuando vuelve la conexión.
              </p>
              <ul className="reveal-stagger mt-6 space-y-4">
                {offlinePoints.map(({ title, text, Icon }) => (
                  <li key={title} className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-heading font-semibold text-foreground">{title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{text}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <Link to="/funciones/modo-sin-conexion" className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold hover:text-primary">
                Cómo funciona sin internet <ArrowRight className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
            <div className="-mx-2 flex justify-center rounded-[24px] bg-secondary p-3 sm:mx-0 sm:p-8">
              <div className="parallax flex w-full justify-center">
                <OfflineDemo />
              </div>
            </div>
          </article>

          <article className="reveal grid items-center gap-8 overflow-hidden rounded-[28px] border border-border bg-background p-6 sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12 lg:p-10">
            <div>
              <div className="flex gap-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-success/10 text-success">
                  <Monitor className="h-6 w-6" aria-hidden="true" />
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-success/10 text-success">
                  <Smartphone className="h-6 w-6" aria-hidden="true" />
                </div>
              </div>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-success">Panel web y app del dueño</p>
              <h3 className="mt-3 text-2xl font-heading font-bold leading-tight sm:text-3xl">Tu negocio desde la computadora o el teléfono</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Revisa las ventas de todas tus cajas y sucursales, el inventario, las compras, el equipo y las finanzas en el panel web, o lo esencial del día en la app.
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                <Link to="/funciones/panel-web" className="group inline-flex items-center gap-2 text-sm font-semibold hover:text-success">
                  Conocer el panel web <ArrowRight className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link to="/funciones/mango-dashboard" className="group inline-flex items-center gap-2 text-sm font-semibold hover:text-success">
                  Conocer la app <ArrowRight className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <ul className="reveal-stagger grid grid-cols-2 gap-3 rounded-[24px] bg-secondary p-4 sm:p-6">
              {panelAreas.map(({ label, Icon }) => (
                <li key={label} className="flex min-h-28 flex-col items-center justify-center gap-2 rounded-2xl bg-background p-3 text-center text-sm font-medium">
                  <Icon className="h-6 w-6 text-success" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </article>
        </div>
        <p className="mt-5 text-center text-xs leading-relaxed text-muted-foreground">
          Las funciones disponibles dependen del plan, los permisos y la configuración del negocio.
        </p>
      </div>
    </section>
  );
}

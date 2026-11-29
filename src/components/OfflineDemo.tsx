import { useEffect, useReducer, useRef, useState } from "react";
import { demoItemsFor, demoMenu, formatNcf, formatRD, saleTotalCents, type MenuItem } from "@/content/offlineDemo";

type SaleState = "wait" | "send" | "ok";
type Sale = { sequence: number; items: MenuItem[]; state: SaleState };

const SEND_MS = 700;
const FIRST_SEQUENCE = 49;

const labels: Record<SaleState, { text: string; className: string }> = {
  ok: { text: "Aceptado", className: "bg-success/10 text-[#15803d]" },
  wait: { text: "En cola", className: "bg-primary/10 text-[#c2410c]" },
  send: { text: "Enviando", className: "demo-sending bg-secondary text-muted-foreground" },
};

const initialSales = (): Sale[] => [
  { sequence: 48, items: [demoMenu[2], demoMenu[7]], state: "wait" },
  { sequence: 47, items: [demoMenu[1], demoMenu[6]], state: "wait" },
  { sequence: 46, items: [demoMenu[0], demoMenu[5]], state: "ok" },
];

const facturas = (count: number) => `${count} ${count === 1 ? "factura" : "facturas"}`;

// Caja de prueba: cobra sin internet, deja las facturas en cola y las envía al reconectar.
export default function OfflineDemo() {
  // Las ventas viven en una ref para que el envío en cola vea siempre el estado actual; cada cambio vuelve a pintar.
  const sales = useRef<Sale[]>(initialSales());
  const [, repaint] = useReducer((n: number) => n + 1, 0);
  const [online, setOnline] = useState(false);
  const [charging, setCharging] = useState(false);
  const [newest, setNewest] = useState<number | null>(null);
  const onlineRef = useRef(false);
  const chargingRef = useRef(false);
  const draining = useRef(false);
  const nextSequence = useRef(FIRST_SEQUENCE);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), []);

  const wait = (ms: number) =>
    new Promise<void>((resolve) => {
      timers.current.push(window.setTimeout(resolve, ms));
    });

  const setState = (sale: Sale, state: SaleState) => {
    sale.state = state;
    repaint();
  };

  // Envía las facturas en cola de la más vieja a la más nueva; si se cae el internet, la que iba vuelve a la cola.
  const drain = async () => {
    if (draining.current) return;
    draining.current = true;
    while (onlineRef.current) {
      const next = sales.current.filter((sale) => sale.state === "wait").at(-1);
      if (!next) break;
      setState(next, "send");
      await wait(SEND_MS);
      setState(next, onlineRef.current ? "ok" : "wait");
    }
    draining.current = false;
  };

  const toggleInternet = () => {
    onlineRef.current = !onlineRef.current;
    setOnline(onlineRef.current);
    if (onlineRef.current) void drain();
  };

  // Un toque, un cobro: la bandera se activa antes del primer await y los toques repetidos se ignoran.
  const charge = async () => {
    if (chargingRef.current) return;
    chargingRef.current = true;
    setCharging(true);
    const sequence = nextSequence.current++;
    const sale: Sale = { sequence, items: demoItemsFor(sequence), state: onlineRef.current ? "send" : "wait" };
    sales.current = [sale, ...sales.current];
    setNewest(sequence);
    if (sale.state === "send") {
      await wait(SEND_MS);
      setState(sale, onlineRef.current ? "ok" : "wait");
    }
    await wait(250);
    chargingRef.current = false;
    setCharging(false);
  };

  const queued = sales.current.filter((sale) => sale.state === "wait").length;
  const status = online
    ? queued
      ? `Internet de vuelta. Enviando ${facturas(queued)}…`
      : "En línea. Todas las facturas fueron aceptadas."
    : `Sin internet. La caja sigue vendiendo: ${facturas(queued)} en cola.`;

  return (
    <section aria-labelledby="demo-caja-titulo" className="w-full max-w-[540px] overflow-hidden rounded-[22px] bg-background shadow-[0_22px_44px_-22px_rgba(15,23,42,0.35),0_2px_8px_rgba(15,23,42,0.06)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
        <div className="min-w-[12rem] flex-1">
          <p id="demo-caja-titulo" className="font-heading text-[15px] font-semibold text-foreground">Caja 1 · Cafetería La Esquina</p>
          <p className="text-[13px] text-muted-foreground">Pruébalo: cobra una venta y vuelve a conectar</p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={online}
          onClick={toggleInternet}
          className="flex min-h-11 shrink-0 items-center gap-2.5 rounded-full border border-border bg-background py-1 pl-3.5 pr-1.5 text-sm font-semibold text-foreground"
        >
          Internet
          <span aria-hidden="true" className={`relative h-7 w-[46px] rounded-full transition-colors ${online ? "bg-[#16a34a]" : "bg-neutral-300"}`}>
            <span className={`absolute left-[3px] top-[3px] h-[22px] w-[22px] rounded-full bg-white shadow transition-transform ${online ? "translate-x-[18px]" : ""}`} />
          </span>
        </button>
      </div>

      <p
        aria-live="polite"
        className={`flex items-center gap-2.5 px-5 py-3 text-sm font-medium transition-colors duration-300 ${online ? "bg-success/10 text-[#15803d]" : "bg-primary/10 text-[#c2410c]"}`}
      >
        <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-current" />
        {status}
      </p>

      <ol aria-label="Últimas ventas de la caja">
        {sales.current.slice(0, 4).map((sale) => {
          const label = labels[sale.state];
          return (
            <li
              key={sale.sequence}
              className={`grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1 border-b border-border px-5 py-3.5 ${sale.sequence === newest ? "demo-sale-new" : ""}`}
            >
              <span className="font-mono text-[13px] font-semibold tabular-nums">{formatNcf(sale.sequence)}</span>
              <span className="text-right text-sm font-semibold tabular-nums">{formatRD(saleTotalCents(sale.items))}</span>
              <span className="truncate text-[13px] text-muted-foreground">{sale.items.map((item) => item.name).join(", ")}</span>
              <span className={`justify-self-end rounded-full px-2.5 py-0.5 text-xs font-semibold ${label.className}`}>{label.text}</span>
            </li>
          );
        })}
      </ol>

      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <button
          type="button"
          onClick={charge}
          disabled={charging}
          className="inline-flex min-h-11 items-center rounded-full bg-primary px-5 font-semibold text-primary-foreground transition-[background-color,transform,opacity] duration-200 hover:bg-primary/90 active:scale-[0.97] disabled:opacity-70"
        >
          Cobrar una venta
        </button>
        <p className="text-xs text-muted-foreground">
          e-NCF reservados para esta caja:
          <br />
          <span className="font-mono tabular-nums">{formatNcf(41)}</span> al <span className="font-mono tabular-nums">{formatNcf(540)}</span>
        </p>
      </div>
    </section>
  );
}

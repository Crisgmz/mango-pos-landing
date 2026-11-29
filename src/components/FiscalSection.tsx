import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const checks = [
  "Factura de consumo (E32) y de crédito fiscal (E31) desde la caja",
  "Números e-NCF reservados por caja: ningún número se repite",
  "Sin internet la venta sale igual y el comprobante se envía al volver",
  "Notas de crédito y anulaciones desde el historial de ventas",
  "Formatos 606, 607 y 608 generados desde tus ventas y compras",
];

export default function FiscalSection() {
  return (
    <section id="fiscal" aria-labelledby="fiscal-titulo" className="py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mb-10 space-y-4 text-center">
          <h2 id="fiscal-titulo" className="text-3xl font-heading font-bold text-foreground sm:text-4xl">
            Facturación <span className="text-[#f97316]">electrónica</span> sin frenar la <span className="text-[#22c55e]">fila</span>
          </h2>
          <p className="mx-auto max-w-3xl font-body leading-relaxed text-muted-foreground">
            MangoPOS emite tus comprobantes fiscales electrónicos (e-CF) a través de Alanube y deja listos los reportes para la DGII, con o sin internet.
          </p>
        </div>
        <div className="grid items-start gap-12 md:grid-cols-2 lg:gap-20">
          <div className="flex justify-center">
            <ul className="max-w-md space-y-3">
              {checks.map((c) => (
                <li key={c} className="flex items-start gap-3 font-body text-sm text-foreground">
                  <span className="mt-0.5 text-success" aria-hidden="true">✓</span>
                  {c}
                </li>
              ))}
              <li className="pt-2 text-xs leading-relaxed text-muted-foreground">
                Para emitir e-CF tu negocio debe estar autorizado como emisor electrónico por la DGII.
              </li>
              <li className="pt-1">
                <Link to="/funciones/facturacion-electronica" className="inline-flex items-center gap-2 text-sm font-semibold hover:text-primary">
                  Ver facturación electrónica <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          <figure className="flex justify-center">
            <div className="parallax w-full max-w-xs rounded-lg border border-border bg-card p-6 font-body shadow-sm">
              <div className="mb-4 border-b border-dashed border-border pb-4 text-center">
                <p className="font-heading text-sm font-bold text-foreground">La Terraza SRL</p>
                <p className="mt-1 text-xs text-muted-foreground">RNC: 1-31-12345-6</p>
              </div>

              <dl className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Tipo</dt>
                  <dd className="text-foreground">Factura de consumo</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">e-NCF</dt>
                  <dd className="font-semibold text-primary">E320000000042</dd>
                </div>
              </dl>

              <div className="my-4 border-t border-dashed border-border" />

              <dl className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Subtotal</dt>
                  <dd className="text-foreground">RD$1,200.00</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">ITBIS (18%)</dt>
                  <dd className="text-foreground">RD$216.00</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Propina legal (10%)</dt>
                  <dd className="text-foreground">RD$120.00</dd>
                </div>
                <div className="flex justify-between border-t border-border pt-2 font-heading text-sm font-bold">
                  <dt>Total</dt>
                  <dd className="text-success">RD$1,536.00</dd>
                </div>
              </dl>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full bg-success/15 px-2 py-1 text-[10px] font-medium text-success">Aceptado</span>
                <span className="rounded-full bg-primary/15 px-2 py-1 text-[10px] font-medium text-primary">Emitido sin internet</span>
              </div>
            </div>
            <figcaption className="sr-only">Ejemplo de factura electrónica de consumo emitida por MangoPOS</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/** Lo que trae MangoPOS en un solo sistema; cada pieza lleva a la página de su función. */
export type SuiteItem = { slug: string; title: string; text: string };

export const suiteItems: SuiteItem[] = [
  { slug: "modo-sin-conexion", title: "Vende sin internet", text: "Cobra, imprime y cierra turno aunque se caiga la conexión." },
  { slug: "facturacion-electronica", title: "Factura e-CF", text: "Comprobantes electrónicos desde la caja, también sin internet." },
  { slug: "ventas-por-zona", title: "Mesas y cocina", text: "Mesas compartidas entre cajas y comandas en pantalla de cocina." },
  { slug: "inventario-avanzado", title: "Inventario", text: "Se descuenta con cada venta, con almacenes, compras y conteos." },
  { slug: "contabilidad", title: "Contabilidad", text: "Cada venta hace su asiento y el 606, 607 y 608 salen listos." },
  { slug: "mango-dashboard", title: "App del dueño", text: "Ventas, existencias y compras desde el teléfono." },
];

export const suitePlatforms = "La caja funciona en Windows y Android. El panel, en cualquier navegador.";

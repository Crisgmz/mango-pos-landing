// Datos y cálculos de la caja de demostración "Sin internet". Dinero siempre en centavos.

export type MenuItem = { name: string; cents: number };

export const demoMenu: MenuItem[] = [
  { name: "La Bandera Dominicana", cents: 45000 },
  { name: "Mofongo de chicharrón", cents: 52000 },
  { name: "Chivo guisado", cents: 65000 },
  { name: "Pescado frito", cents: 75000 },
  { name: "Sancocho", cents: 48000 },
  { name: "Morir soñando", cents: 17500 },
  { name: "Presidente grande", cents: 25000 },
  { name: "Jugo de chinola", cents: 15000 },
  { name: "Flan de coco", cents: 16000 },
  { name: "Café con leche", cents: 8500 },
];

/** Porcentaje entero de un monto en centavos, redondeado al céntimo con la mitad hacia arriba. */
const percentOf = (cents: number, percent: number) => Math.floor((cents * percent + 50) / 100);

/** Subtotal más ITBIS 18 % y propina legal 10 %, ambos sobre el subtotal. */
export const saleTotalCents = (items: MenuItem[]) => {
  const subtotal = items.reduce((sum, item) => sum + item.cents, 0);
  return subtotal + percentOf(subtotal, 18) + percentOf(subtotal, 10);
};

/** "RD$1,113.60" sin depender del idioma del navegador. */
export const formatRD = (cents: number) => {
  const pesos = Math.floor(cents / 100).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `RD$${pesos}.${String(cents % 100).padStart(2, "0")}`;
};

export const formatNcf = (sequence: number) => `E32${String(sequence).padStart(10, "0")}`;

/** Artículos de la venta número `sequence`: de uno a tres, siempre los mismos para el mismo número. */
export const demoItemsFor = (sequence: number) =>
  Array.from({ length: 1 + (sequence % 3) }, (_, i) => demoMenu[(sequence * 7 + i * 3) % demoMenu.length]);

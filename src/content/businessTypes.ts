import type { ShotName } from "@/content/shots";

export type BusinessType = {
  id: string;
  label: string;
  title: string;
  description: string;
  points: string[];
  image: ShotName;
  alt: string;
  /** Página de función que amplía este caso. */
  slug: string;
};

// Pestañas de "Para tu tipo de negocio" en la portada.
export const businessTypes: BusinessType[] = [
  {
    id: "restaurante",
    label: "Restaurante",
    title: "Mesas, zonas y comandas sin carreras",
    description: "Cada mesero ve el mismo salón desde cualquier caja del local, y la cocina recibe cada pedido en su área.",
    points: [
      "Mesas por zona, compartidas entre todas las cajas",
      "Comandas a cocina y bar, cada una a su impresora o pantalla",
      "Dividir la cuenta por persona, por partes o por artículo",
    ],
    image: "caja-mesa",
    alt: "Mesa 6 abierta en la caja con su comanda enviada a cocina",
    slug: "ventas-por-zona",
  },
  {
    id: "comida-rapida",
    label: "Comida rápida",
    title: "Cobra en segundos en el mostrador",
    description: "Una pantalla pensada para la fila: busca, toca y cobra, sin abrir una mesa.",
    points: [
      "Venta rápida con categorías, combos y ofertas",
      "Modificadores en un toque, con su precio",
      "Pantalla de cocina con el tiempo de cada orden",
    ],
    image: "caja-venta-rapida",
    alt: "Venta rápida en el mostrador con categorías y productos",
    slug: "kds-cocina",
  },
  {
    id: "cafeteria",
    label: "Cafetería",
    title: "Cada bebida como la pide el cliente",
    description: "Tamaño, leche y extras en un solo diálogo, y el inventario se ajusta solo.",
    points: [
      "Opciones que suman o quitan insumos de la receta",
      "Agotado automático cuando falta un insumo",
      "Cierre de caja a ciegas al final del turno",
    ],
    image: "caja-personalizar",
    alt: "Diálogo Personalizar de un latte con leche de almendra",
    slug: "recetas-y-modificadores",
  },
  {
    id: "bar",
    label: "Bar y lounge",
    title: "Cuentas abiertas que se dividen sin discusión",
    description: "La cuenta crece toda la noche y al final cada quien paga lo suyo, con su comprobante.",
    points: [
      "Subcuentas por persona o en partes iguales",
      "Propina legal del 10 % calculada al céntimo",
      "Efectivo, tarjeta y transferencia en la misma cuenta",
    ],
    image: "caja-dividir-cuenta",
    alt: "Cuenta dividida en subcuentas",
    slug: "dividir-cuenta",
  },
  {
    id: "cadenas",
    label: "Cadenas y franquicias",
    title: "Todas tus sucursales en un solo lugar",
    description: "Un catálogo central, precios por sucursal y una casa de producción que abastece a todas.",
    points: [
      "Empresas y franquicias con su propio catálogo",
      "Producción central y transferencias entre almacenes",
      "Ventas por sucursal, por caja y por cajero",
    ],
    image: "sucursales",
    alt: "Lista de sucursales del negocio",
    slug: "empresas-y-franquicias",
  },
];

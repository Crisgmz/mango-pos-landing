// Capturas de pantalla optimizadas en assets/shots/:
//   <nombre>.avif (1600 px), <nombre>-800.avif (800 px) y <nombre>.jpg (1280 px, respaldo).
// Para agregar una nueva, genera los tres archivos y anota aquí su tamaño a 1600 px.
const files = import.meta.glob("../../assets/shots/*.{avif,jpg}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const dimensions = {
  "caja-cierre-ciegas": [1600, 1004],
  "caja-dividir-cuenta": [1600, 1004],
  "caja-historial": [1600, 1004],
  "caja-kds": [1600, 1004],
  "caja-mesa": [1600, 1004],
  "caja-pago-ecf": [1600, 1004],
  "caja-personalizar": [1600, 1004],
  "caja-venta-rapida": [1600, 1004],
  cocina: [1600, 912],
  combos: [1600, 912],
  comprobantes: [1600, 912],
  dashboard: [1600, 1192],
  fidelidad: [1600, 912],
  kardex: [1600, 912],
  metas: [1600, 912],
  productos: [1600, 912],
  reportes: [1600, 912],
  sucursales: [1600, 912],
  usuarios: [1600, 912],
  "ventas-a-credito": [1600, 912],
  ventas: [1600, 912],
} as const satisfies Record<string, readonly [number, number]>;

export type ShotName = keyof typeof dimensions;

export type ShotSources = {
  avif: string;
  avifSmall: string;
  jpg: string;
  width: number;
  height: number;
};

const url = (file: string) => {
  const found = files[`../../assets/shots/${file}`];
  if (!found) throw new Error(`Falta la captura assets/shots/${file}`);
  return found;
};

export const getShot = (name: ShotName): ShotSources => {
  const [width, height] = dimensions[name];
  return {
    avif: url(`${name}.avif`),
    avifSmall: url(`${name}-800.avif`),
    jpg: url(`${name}.jpg`),
    width,
    height,
  };
};

export const shotNames = Object.keys(dimensions) as ShotName[];

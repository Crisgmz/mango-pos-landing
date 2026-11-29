import { useState } from "react";
import { Pause, Play } from "lucide-react";

// Logos a 256 px sobre blanco en assets/logos/ (los originales están en "assets/logos partners/").
const logoFiles = import.meta.glob("../../assets/logos/*.jpg", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const partners = [
  { name: "Tropella Cocktails", file: "Tropella-cocktails" },
  { name: "Kokoro", file: "kokoro-sushi-roll" },
  { name: "Mediotiempo", file: "mediotiempo" },
  { name: "Tropella", file: "tropella" },
  { name: "La Cocina Mexicana Auténtica", file: "la-cocina-mexicana" },
  { name: "El Encuentro Gastrobar", file: "el-encuentro-gastrobar" },
  { name: "Tiempo Extra Crispy Chicken", file: "tiempo-extra" },
  { name: "Ecodome Village", file: "ecodome-village" },
  { name: "Maricela's Restaurante y Terraza", file: "maricelas-restaurante" },
  { name: "una taza naranja con cubiertos", file: "logo-taza-naranja" },
  { name: "Estancia Nueva Sports Club", file: "estancia-nueva" },
  { name: "Ecobar & Lounge", file: "ecobar-lounge" },
  { name: "La Done", file: "la-done" },
];

const logos = partners.map((partner) => ({
  name: partner.name,
  src: logoFiles[`../../assets/logos/${partner.file}.jpg`],
}));

export default function PartnersSection() {
  const [paused, setPaused] = useState(false);

  return (
    <section id="partners" aria-labelledby="partners-titulo" className="bg-background py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center">
          <h2 id="partners-titulo" className="text-3xl font-heading font-bold text-foreground sm:text-4xl">
            Marcas que confían en <span className="text-[#f97316]">Mango</span>
            <span className="text-[#22c55e]">POS</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-body leading-relaxed text-muted-foreground">
            Restaurantes y conceptos que ya operan con los mismos estándares de organización, velocidad y trazabilidad.
          </p>
        </div>
      </div>
      <div className="partner-marquee mt-10 w-full overflow-hidden" data-paused={paused}>
        <div className="partner-marquee-track">
          {[0, 1].map((copy) => (
            <ul key={copy} className="partner-marquee-group" aria-hidden={copy === 1 ? true : undefined}>
              {logos.map((logo) => (
                <li key={logo.name} className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-white sm:h-32 sm:w-32">
                  <img
                    src={logo.src}
                    alt={copy === 1 ? "" : `Logo de ${logo.name}`}
                    className="h-full w-full object-cover"
                    decoding="async"
                    height={128}
                    loading="lazy"
                    width={128}
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      {/* Pausa visible para el carrusel en movimiento (WCAG 2.2.2). Con "reducir movimiento" no hay carrusel y no hace falta. */}
      <div className="mt-6 flex justify-center motion-reduce:hidden">
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
        >
          {paused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
          {paused ? "Reanudar logos" : "Pausar logos"}
        </button>
      </div>
    </section>
  );
}

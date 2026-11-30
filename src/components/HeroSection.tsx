import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Shot from "@/components/Shot";
import heroVideo from "../../assets/media/hero.mp4";
import heroPoster from "../../assets/media/hero-poster.jpg";
import { primaryLinks } from "@/content/site";

const points = [
  "Vende, cobra e imprime aunque se caiga el internet.",
  "Facturación electrónica (e-CF) desde la misma caja.",
  "Caja, cocina, inventario y contabilidad conectados.",
];

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // El video de fondo es decorativo: solo se reproduce si la persona no pidió reducir el movimiento.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (motion.matches) video.pause();
      else video.play().catch(() => undefined);
    };
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  return (
    <section className="relative isolate overflow-hidden pt-24 pb-0 md:pt-28 md:pb-0">
      <div className="parallax-hero-bg pointer-events-none absolute inset-0 z-0">
        <video
          ref={videoRef}
          aria-hidden="true"
          className="h-full w-full object-cover"
          loop
          muted
          playsInline
          poster={heroPoster}
          preload="none"
          src={heroVideo}
        />
      </div>

      <div className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(90deg,hsl(var(--background)/0.96)_0%,hsl(var(--background)/0.84)_36%,hsl(var(--background)/0.46)_70%,hsl(var(--background)/0.26)_100%)]" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_top_left,hsl(var(--background)/0.97)_0%,transparent_58%)]" />

      <div className="relative z-20 mx-auto max-w-[1500px] pl-4 pr-4 sm:pl-10 sm:pr-0 lg:pl-16 lg:pr-0">
        <div className="grid items-stretch gap-2 md:grid-cols-[0.7fr_1.3fr] lg:gap-4">
          <div className="hero-stagger max-w-[500px] space-y-5 pt-6 md:pt-12 lg:pl-4">
            <p className="inline-flex items-center gap-2 rounded-full bg-success/10 px-3 py-1 text-xs font-semibold text-success">
              <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
              Nueva versión: vende sin internet y factura e-CF
            </p>

            <h1 className="max-w-[18ch] text-left font-heading text-[clamp(2.4rem,1.6rem+3vw,3.2rem)] font-bold leading-[1.1] tracking-tight">
              <span className="block text-foreground">El sistema</span>
              <span className="block">
                <span className="text-[#f97316]">Mango</span>
                <span className="text-[#22c55e]">POS</span>
              </span>
              <span className="block text-foreground">para restaurantes</span>
            </h1>

            <p className="max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
              Vende más rápido, cobra mejor y controla tu operación desde una sola plataforma pensada para restaurantes y negocios de comida que quieren crecer con más orden.
            </p>

            <ul className="space-y-2.5 font-body text-[15px] text-muted-foreground sm:text-base">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-1 text-success" aria-hidden="true">✓</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 pt-1">
              <Button asChild size="lg">
                <Link to={primaryLinks.pricing}>14 Días Gratis</Link>
              </Button>
              <Button asChild variant="ghost" size="lg">
                <Link to={primaryLinks.features}>Explorar funciones</Link>
              </Button>
            </div>
          </div>

          <div className="hero-shot-in relative min-h-[360px] sm:min-h-[540px] md:min-h-[660px]">
            <div className="parallax-hero-shot absolute inset-0 top-[2.2rem] md:-bottom-32 md:-right-32 md:left-32 md:top-[4.1rem] lg:-right-44 lg:left-40 xl:-right-56 xl:left-44">
              <div className="relative h-full w-full overflow-hidden rounded-[8px] border border-white/70 bg-white shadow-[0_40px_100px_-35px_rgba(15,23,42,0.45)]">
                <Shot
                  alt="Caja de MangoPOS con la mesa 6 y su comanda enviada a cocina"
                  className="h-full w-full object-cover object-left-top"
                  name="caja-mesa"
                  priority
                  sizes="(min-width: 768px) 70vw, 100vw"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent via-background/18 to-background" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

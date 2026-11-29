import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { appUrl, primaryLinks } from "@/content/site";

export default function FinalCTA() {
  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="py-16 md:py-20 bg-secondary">
      <div className="reveal max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 id="contacto-titulo" className="text-3xl sm:text-4xl font-heading font-bold text-foreground leading-tight">
          <span className="block md:whitespace-nowrap">
            Lleva tu operación a una plataforma más
          </span>
          <span className="block">
            <span className="text-[#22c55e]">ordenada</span>, rápida y <span className="text-[#f97316]">escalable</span>
          </span>
        </h2>

        <p className="mt-4 text-muted-foreground font-body leading-relaxed max-w-lg mx-auto">
          Revisa las funciones, compara los planes y evalúa qué configuración encaja mejor con tu restaurante, cafetería, bar o negocio de comida.
        </p>

        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <Button asChild size="lg">
            <Link to={primaryLinks.features}>Explorar características</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to={primaryLinks.pricing}>14 Días Gratis</Link>
          </Button>
        </div>

        <p className="mt-6 text-xs text-muted-foreground font-body">
          Implementación guiada · Configuración operativa · Escalable según tu negocio
        </p>

        <p className="mt-3 text-xs text-muted-foreground font-body">
          ¿Ya tienes cuenta? <a className="text-foreground underline underline-offset-4" href={appUrl} rel="noreferrer" target="_blank">Iniciar Sesión</a>
        </p>
      </div>
    </section>
  );
}

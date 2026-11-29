import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMeta from "@/components/PageMeta";
import { Button } from "@/components/ui/button";

const NotFound = () => (
  <div className="min-h-screen bg-background">
    <PageMeta title="Página no encontrada | MangoPOS" description="La página que buscas no existe o cambió de dirección." path="/" />
    <Navbar />
    <main id="contenido" className="flex min-h-[70dvh] items-center justify-center px-4 pt-24 pb-16">
      <div className="text-center">
        <p className="text-sm font-semibold text-primary">Error 404</p>
        <h1 className="mt-2 text-4xl font-heading font-bold text-foreground">No encontramos esta página</h1>
        <p className="mt-4 text-muted-foreground">Puede que el enlace esté mal escrito o que la página haya cambiado de dirección.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link to="/">Volver al inicio</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/caracteristicas">Ver funciones</Link>
          </Button>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export default NotFound;

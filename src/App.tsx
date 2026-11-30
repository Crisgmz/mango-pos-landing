import { lazy, Suspense, useEffect, useLayoutEffect, useRef } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Index from "./pages/Index.tsx";
import { startReveal } from "./lib/reveal";

// La portada va en el paquete principal; las demás páginas se cargan al visitarlas.
const Precios = lazy(() => import("./pages/Precios.tsx"));
const Caracteristicas = lazy(() => import("./pages/Caracteristicas.tsx"));
const FeaturePage = lazy(() => import("./pages/FeaturePage.tsx"));
const Privacidad = lazy(() => import("./pages/Privacidad.tsx"));
const Terminos = lazy(() => import("./pages/Terminos.tsx"));
const PoliticasDePago = lazy(() => import("./pages/PoliticasDePago.tsx"));
const EliminarDatos = lazy(() => import("./pages/EliminarDatos.tsx"));
const NotFound = lazy(() => import("./pages/NotFound.tsx"));

function RouteFocus() {
  const location = useLocation();
  const firstRender = useRef(true);

  useEffect(() => {
    const isFirst = firstRender.current;
    firstRender.current = false;

    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1));
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "start" }));
      return;
    }

    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    if (isFirst) return;

    // Al cambiar de página, el lector de pantalla empieza por el título nuevo.
    requestAnimationFrame(() => {
      const heading = document.querySelector<HTMLElement>("main h1");
      if (!heading) return;
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    });
  }, [location.hash, location.pathname]);

  return null;
}

// Antes del primer pintado, para que lo que va a aparecer no se vea un instante y luego se esconda.
function RevealOnScroll() {
  useLayoutEffect(() => startReveal(), []);
  return null;
}

const App = () => (
  <BrowserRouter>
    <RouteFocus />
    <RevealOnScroll />
    <a
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:shadow-lg"
      href="#contenido"
    >
      Saltar al contenido
    </a>
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/caracteristicas" element={<Caracteristicas />} />
        <Route path="/precios" element={<Precios />} />
        <Route path="/privacidad" element={<Privacidad />} />
        <Route path="/terminos" element={<Terminos />} />
        <Route path="/politicas-de-pago" element={<PoliticasDePago />} />
        <Route path="/eliminar-datos" element={<EliminarDatos />} />
        <Route path="/funciones/:slug" element={<FeaturePage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  </BrowserRouter>
);

export default App;

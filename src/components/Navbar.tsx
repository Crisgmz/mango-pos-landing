import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import mangoLogo from "../../assets/mango-logo.png";
import { featureGroups } from "@/content/features";
import { appUrl, helpLinks, primaryLinks } from "@/content/site";

type NavKey = "Funciones" | "Centro de ayuda";

const navLinks: { label: string; href: string; dropdown?: NavKey }[] = [
  { label: "Inicio", href: primaryLinks.home },
  { label: "Funciones", href: primaryLinks.features, dropdown: "Funciones" },
  { label: "Precios", href: primaryLinks.pricing },
  { label: "Centro de ayuda", href: primaryLinks.pricingFaq, dropdown: "Centro de ayuda" },
];

const panelIds: Record<NavKey, string> = {
  Funciones: "menu-funciones",
  "Centro de ayuda": "menu-ayuda",
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<NavKey | null>(null);
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout>>();
  const navRef = useRef<HTMLElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Escape cierra cualquier menú abierto.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setActiveDropdown(null);
      setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const closeAll = () => {
    clearTimeout(dropdownTimeout.current);
    setActiveDropdown(null);
    setMobileOpen(false);
  };

  const openDropdown = (key: NavKey) => {
    clearTimeout(dropdownTimeout.current);
    setActiveDropdown(key);
  };

  const closeDropdownSoon = () => {
    dropdownTimeout.current = setTimeout(() => setActiveDropdown(null), 150);
  };

  // Cierra los menús; "Inicio" estando ya en la portada solo sube al principio.
  const onNavClick = (href: string) => (event: MouseEvent) => {
    closeAll();
    if (href === "/" && location.pathname === "/" && !location.hash) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <nav
      ref={navRef}
      aria-label="Principal"
      className={`fixed left-0 right-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        scrolled ? "border-b border-border bg-background/90 backdrop-blur-lg" : "bg-background/80 backdrop-blur-md"
      }`}
      onMouseLeave={closeDropdownSoon}
      onBlur={(event) => {
        if (!navRef.current?.contains(event.relatedTarget as Node | null)) setActiveDropdown(null);
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link to={primaryLinks.home} className="flex items-center" onClick={onNavClick(primaryLinks.home)}>
            <img alt="MangoPOS, ir al inicio" className="h-11 w-auto object-contain sm:h-12" height={152} src={mangoLogo} width={400} />
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              if (!link.dropdown) {
                return (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      onClick={onNavClick(link.href)}
                      onMouseEnter={() => setActiveDropdown(null)}
                      className="block px-3 py-2 font-body text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              }
              const key = link.dropdown;
              const open = activeDropdown === key;
              return (
                <li key={link.label} onMouseEnter={() => openDropdown(key)}>
                  <button
                    type="button"
                    aria-controls={panelIds[key]}
                    aria-expanded={open}
                    onClick={() => (open ? setActiveDropdown(null) : openDropdown(key))}
                    className={`flex items-center gap-1 px-3 py-2 font-body text-sm transition-colors ${
                      open ? "text-foreground" : "text-muted-foreground hover:text-primary"
                    }`}
                  >
                    {link.label}
                    <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>

                  {key === "Funciones" && open && (
                    <div
                      id={panelIds[key]}
                      className="menu-drop absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-border bg-background shadow-[0_22px_50px_-35px_rgba(15,23,42,0.4)]"
                    >
                      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-3 gap-10">
                          {Object.values(featureGroups).map((group) => (
                            <div key={group.title}>
                              <p className="font-body text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">{group.title}</p>
                              <ul className="mt-5 space-y-1">
                                {group.items.map((item) => {
                                  const Icon = item.icon;
                                  return (
                                    <li key={item.slug}>
                                      <Link
                                        className="flex items-start gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-secondary focus-visible:bg-secondary"
                                        onClick={closeAll}
                                        to={`/funciones/${item.slug}`}
                                      >
                                        <span className="mt-0.5 text-muted-foreground">
                                          <Icon className="h-4 w-4" aria-hidden="true" />
                                        </span>
                                        <span>
                                          <span className="flex items-center gap-2 font-heading text-sm font-semibold text-foreground">
                                            {item.shortTitle}
                                            {item.badge === "Nuevo" && (
                                              <span className="rounded-full bg-success/10 px-1.5 py-0.5 text-[10px] font-semibold text-success">Nuevo</span>
                                            )}
                                          </span>
                                          <span className="mt-1 block font-body text-sm leading-relaxed text-muted-foreground">{item.shortDescription}</span>
                                        </span>
                                      </Link>
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          ))}
                        </div>
                        <div className="mt-6 border-t border-border pt-5">
                          <Link
                            className="inline-flex items-center gap-2 font-body text-sm font-medium text-foreground transition-colors hover:text-primary"
                            onClick={closeAll}
                            to={primaryLinks.features}
                          >
                            Ver todas las características
                            <ChevronDown className="h-4 w-4 -rotate-90" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}

                  {key === "Centro de ayuda" && open && (
                    <div
                      id={panelIds[key]}
                      className="menu-drop absolute inset-x-0 top-full border-t border-border bg-background shadow-[0_22px_50px_-35px_rgba(15,23,42,0.4)]"
                    >
                      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-[1.2fr_1fr] gap-12">
                          <div>
                            <p className="font-body text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">Centro de ayuda</p>
                            <ul className="mt-5 space-y-1">
                              {helpLinks.map((item) => (
                                <li key={item.title}>
                                  <Link className="block rounded-xl px-3 py-3 transition-colors hover:bg-secondary focus-visible:bg-secondary" onClick={closeAll} to={item.href}>
                                    <span className="block font-heading text-sm font-semibold text-foreground">{item.title}</span>
                                    <span className="mt-1 block font-body text-sm leading-relaxed text-muted-foreground">{item.desc}</span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="rounded-2xl border border-border bg-secondary/35 p-6">
                            <p className="font-body text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">Soporte para producción</p>
                            <p className="mt-3 font-heading text-2xl font-bold text-foreground">Te acompañamos antes y después de salir en vivo</p>
                            <p className="mt-3 font-body text-sm leading-relaxed text-muted-foreground">
                              Si tu negocio ya está listo para implementar MangoPOS, te ayudamos con configuración inicial, estructura operativa y acompañamiento de salida a producción.
                            </p>
                            <div className="mt-6">
                              <Button asChild size="sm">
                                <Link onClick={closeAll} to={primaryLinks.finalCta}>Hablar con el equipo</Link>
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-3 md:flex">
            <Button asChild variant="ghost" size="sm">
              <a href={appUrl} rel="noreferrer" target="_blank">Iniciar Sesión</a>
            </Button>
            <Button asChild size="sm">
              <Link to={primaryLinks.pricing}>14 Días Gratis</Link>
            </Button>
          </div>

          <button
            type="button"
            aria-controls="menu-movil"
            aria-expanded={mobileOpen}
            className="p-2 text-foreground md:hidden"
            onClick={() => setMobileOpen((value) => !value)}
          >
            <span className="sr-only">{mobileOpen ? "Cerrar menú" : "Abrir menú"}</span>
            <span className="flex w-5 flex-col gap-1" aria-hidden="true">
              <span className={`block h-0.5 bg-foreground transition-transform ${mobileOpen ? "translate-y-1.5 rotate-45" : ""}`} />
              <span className={`block h-0.5 bg-foreground transition-opacity ${mobileOpen ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 bg-foreground transition-transform ${mobileOpen ? "-translate-y-1.5 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="menu-movil" className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-border bg-background p-4 menu-drop md:hidden">
          <ul>
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.href}
                  onClick={onNavClick(link.href)}
                  className="block w-full rounded-md px-3 py-3 text-left font-body text-sm text-foreground hover:bg-secondary hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-4 rounded-xl border border-border bg-secondary/35 p-3">
            <p className="font-body text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">Lo nuevo</p>
            <ul className="mt-3 space-y-2">
              {Object.values(featureGroups)
                .flatMap((group) => group.items)
                .filter((item) => item.badge === "Nuevo")
                .slice(0, 5)
                .map((item) => (
                  <li key={item.slug}>
                    <Link className="block rounded-md px-3 py-2 font-body text-sm text-foreground hover:bg-background" onClick={closeAll} to={`/funciones/${item.slug}`}>
                      {item.shortTitle}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          <div className="mt-4 flex flex-col gap-2">
            <Button asChild variant="ghost" className="w-full">
              <a href={appUrl} rel="noreferrer" target="_blank">Iniciar Sesión</a>
            </Button>
            <Button asChild className="w-full">
              <Link onClick={closeAll} to={primaryLinks.pricing}>14 Días Gratis</Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}

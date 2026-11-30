import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeAll, describe, expect, it } from "vitest";
import BusinessTypesSection from "@/components/BusinessTypesSection";

beforeAll(() => {
  // jsdom no implementa scrollIntoView.
  Element.prototype.scrollIntoView = () => {};
});

const renderSection = () =>
  render(
    <MemoryRouter>
      <BusinessTypesSection />
    </MemoryRouter>,
  );

const visiblePanels = () => screen.getAllByRole("tabpanel", { hidden: true }).filter((panel) => !panel.hidden);

describe("tipos de negocio", () => {
  it("muestra un solo panel, el de la pestaña elegida", () => {
    renderSection();
    expect(visiblePanels()).toHaveLength(1);
    fireEvent.click(screen.getByRole("tab", { name: "Cafetería" }));
    expect(screen.getByRole("tab", { name: "Cafetería" })).toHaveAttribute("aria-selected", "true");
    expect(visiblePanels().map((panel) => panel.id)).toEqual(["panel-cafeteria"]);
  });

  it("las flechas, Inicio y Fin mueven la pestaña elegida y el foco", () => {
    renderSection();
    const first = screen.getByRole("tab", { name: "Restaurante" });
    fireEvent.keyDown(first, { key: "ArrowLeft" });
    expect(screen.getByRole("tab", { name: "Cadenas y franquicias" })).toHaveFocus();
    expect(visiblePanels().map((panel) => panel.id)).toEqual(["panel-cadenas"]);
    fireEvent.keyDown(document.activeElement!, { key: "Home" });
    expect(first).toHaveFocus();
    expect(first).toHaveAttribute("tabindex", "0");
  });
});

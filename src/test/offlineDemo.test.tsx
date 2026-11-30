import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import OfflineDemo from "@/components/OfflineDemo";
import { demoMenu, formatNcf, formatRD, saleTotalCents } from "@/content/offlineDemo";

const item = (name: string) => demoMenu.find((entry) => entry.name === name)!;

describe("cálculos de la caja de demostración", () => {
  it("suma ITBIS 18 % y propina legal 10 % sobre el subtotal", () => {
    // Mofongo 520.00 + 2 Morir soñando 350.00 = 870.00; ITBIS 156.60; propina 87.00.
    const items = [item("Mofongo de chicharrón"), item("Morir soñando"), item("Morir soñando")];
    expect(saleTotalCents(items)).toBe(111360);
    expect(formatRD(111360)).toBe("RD$1,113.60");
  });

  it("redondea al céntimo con la mitad hacia arriba", () => {
    // 0.25: ITBIS 0.045 sube a 0.05 y propina 0.025 sube a 0.03.
    expect(saleTotalCents([{ name: "Prueba", cents: 25 }])).toBe(33);
  });

  it("da formato a montos y e-NCF", () => {
    expect(formatRD(80000)).toBe("RD$800.00");
    expect(formatRD(123456789)).toBe("RD$1,234,567.89");
    expect(formatNcf(49)).toBe("E320000000049");
  });
});

describe("caja de demostración", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  const rows = () => screen.getByRole("list", { name: "Últimas ventas de la caja" }).querySelectorAll("li");

  it("un doble toque en Cobrar registra una sola venta", () => {
    render(<OfflineDemo />);
    const button = screen.getByRole("button", { name: "Cobrar una venta" });
    fireEvent.click(button);
    fireEvent.click(button);
    expect(rows()).toHaveLength(4);
    expect(screen.getAllByText("E320000000049")).toHaveLength(1);
    expect(screen.queryByText("E320000000050")).toBeNull();
    expect(screen.getByText("Sin internet. La caja sigue vendiendo: 3 facturas en cola.")).toBeInTheDocument();
  });

  it("al volver el internet envía la cola y todo queda aceptado", async () => {
    vi.useFakeTimers();
    render(<OfflineDemo />);
    fireEvent.click(screen.getByRole("switch", { name: "Internet" }));
    expect(screen.getByRole("switch", { name: "Internet" })).toHaveAttribute("aria-checked", "true");
    await act(async () => {
      await vi.advanceTimersByTimeAsync(2000);
    });
    expect(screen.getByText("En línea. Todas las facturas fueron aceptadas.")).toBeInTheDocument();
    expect(screen.queryByText("En cola")).toBeNull();
  });

  it("si se cae el internet mientras envía, la factura vuelve a la cola", async () => {
    vi.useFakeTimers();
    render(<OfflineDemo />);
    const internet = screen.getByRole("switch", { name: "Internet" });
    fireEvent.click(internet);
    fireEvent.click(internet);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1000);
    });
    expect(screen.getByText("Sin internet. La caja sigue vendiendo: 2 facturas en cola.")).toBeInTheDocument();
  });
});

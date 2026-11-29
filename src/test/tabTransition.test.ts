import { afterEach, describe, expect, it, vi } from "vitest";
import { switchTab } from "@/lib/tabTransition";

type StartViewTransition = (callback: () => void) => { finished: Promise<void> };
const doc = document as unknown as { startViewTransition?: StartViewTransition };

afterEach(() => {
  delete doc.startViewTransition;
  delete document.documentElement.dataset.tabDirection;
  delete document.documentElement.dataset.tabGroup;
});

describe("cambio de pestaña", () => {
  it("sin transiciones de vista, cambia en el acto", () => {
    const update = vi.fn();
    switchTab("negocios", "forward", update);
    expect(update).toHaveBeenCalledOnce();
    expect(document.documentElement.dataset.tabDirection).toBeUndefined();
  });

  it("marca la dirección mientras dura la transición y la limpia al terminar", async () => {
    let finish!: () => void;
    const finished = new Promise<void>((resolve) => (finish = resolve));
    doc.startViewTransition = (callback) => {
      callback();
      return { finished };
    };
    const update = vi.fn();
    switchTab("funciones", "back", update);
    expect(update).toHaveBeenCalledOnce();
    expect(document.documentElement.dataset.tabGroup).toBe("funciones");
    expect(document.documentElement.dataset.tabDirection).toBe("back");
    finish();
    await finished;
    await Promise.resolve();
    expect(document.documentElement.dataset.tabDirection).toBeUndefined();
    expect(document.documentElement.dataset.tabGroup).toBeUndefined();
  });
});

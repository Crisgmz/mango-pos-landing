import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { startReveal } from "@/lib/reveal";

type Callback = (entries: Partial<IntersectionObserverEntry>[]) => void;
const observers: { callback: Callback; targets: Set<Element> }[] = [];

class FakeIntersectionObserver {
  targets = new Set<Element>();
  constructor(public callback: Callback) {
    observers.push(this);
  }
  observe(target: Element) {
    this.targets.add(target);
  }
  unobserve(target: Element) {
    this.targets.delete(target);
  }
  disconnect() {
    this.targets.clear();
  }
}

let stop: () => void = () => {};

beforeEach(() => {
  observers.length = 0;
  (window as unknown as { IntersectionObserver: unknown }).IntersectionObserver = FakeIntersectionObserver;
  document.body.innerHTML = '<div class="reveal" id="a"></div><ul class="reveal-stagger" id="b"><li></li></ul><p id="c"></p>';
});

afterEach(() => {
  stop();
  delete (window as unknown as { IntersectionObserver?: unknown }).IntersectionObserver;
});

describe("aparición al llegar con el scroll", () => {
  it("vigila solo los bloques marcados y los muestra una sola vez al entrar", () => {
    stop = startReveal();
    expect(document.documentElement.classList.contains("reveal-ready")).toBe(true);
    const [observer] = observers;
    expect([...observer.targets].map((element) => element.id).sort()).toEqual(["a", "b"]);

    const a = document.getElementById("a")!;
    observer.callback([{ target: a, isIntersecting: true }]);
    expect(a.classList.contains("is-visible")).toBe(true);
    expect(observer.targets.has(a)).toBe(false);
    expect(document.getElementById("b")!.classList.contains("is-visible")).toBe(false);
  });

  it("también vigila lo que llega después, como una página que carga al visitarla", async () => {
    stop = startReveal();
    const late = document.createElement("section");
    late.innerHTML = '<div class="reveal" id="tarde"></div>';
    document.body.append(late);
    await Promise.resolve();
    expect([...observers[0].targets].map((element) => element.id)).toContain("tarde");
  });

  it("al detenerse quita la marca y deja todo visible", () => {
    stop = startReveal();
    stop();
    stop = () => {};
    expect(document.documentElement.classList.contains("reveal-ready")).toBe(false);
  });
});

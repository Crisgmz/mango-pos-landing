import { flushSync } from "react-dom";

export type TabDirection = "forward" | "back";

/** Grupos de pestañas de la portada; cada uno anima solo su propio panel. */
export type TabGroup = "negocios" | "funciones";

/**
 * Cambia de pestaña con una transición de vista que se desliza hacia el lado de la pestaña nueva.
 * Solo el panel del grupo que cambia entra en la transición; los demás quedan quietos.
 * Sin soporte del navegador o con "reducir movimiento", el cambio es inmediato.
 */
export function switchTab(group: TabGroup, direction: TabDirection, update: () => void) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduceMotion) {
    update();
    return;
  }
  const root = document.documentElement;
  root.dataset.tabGroup = group;
  root.dataset.tabDirection = direction;
  const transition = document.startViewTransition(() => flushSync(update));
  transition.finished.finally(() => {
    delete root.dataset.tabGroup;
    delete root.dataset.tabDirection;
  });
}

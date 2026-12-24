import { useState, useRef } from "react";
import { flushSync } from "react-dom";
import type { EventItem } from "../(experience)/program";

function motion() {
  return !matchMedia("(prefers-reduced-motion: reduce)").matches;
}
export function usePurchase() {
  const [order, setOrder] = useState<EventItem>();
  const origin = useRef<HTMLElement>(null);
  const transition = useRef<ViewTransition | null>(null);
  const activeArt = useRef<HTMLElement | null>(null);
  function change(item?: EventItem) {
    const button = origin.current;
    const source =
      button?.querySelector<HTMLElement>(".artwork") ??
      button?.closest(".pr-scene")?.querySelector<HTMLElement>(".artwork");
    const commit = () => {
      flushSync(() => setOrder(item));
      if (!item) button?.focus({ preventScroll: true });
    };
    transition.current?.skipTransition();
    activeArt.current?.style.removeProperty("view-transition-name");
    activeArt.current = null;
    if (!source || !document.startViewTransition || !motion()) {
      commit();
      return;
    }
    const dialogArt = () =>
      document.querySelector<HTMLElement>(".purchase .artwork");
    const before = item ? source : dialogArt();
    if (!before) {
      commit();
      return;
    }
    activeArt.current = before;
    before.style.viewTransitionName = "prisma-art";
    const next = document.startViewTransition(() => {
      if (transition.current !== next) return;
      before.style.viewTransitionName = "";
      commit();
      const after = item ? dialogArt() : source;
      activeArt.current = after;
      if (after) after.style.viewTransitionName = "prisma-art";
    });
    // Interrupting a snapshot rejects ready even when the DOM update succeeds.
    next.ready.catch((error) => {
      if (error.name !== "AbortError") console.error(error);
    });
    transition.current = next;
    next.finished.finally(() => {
      if (transition.current !== next) return;
      activeArt.current?.style.removeProperty("view-transition-name");
      activeArt.current = null;
      transition.current = null;
    });
  }
  const open = (item: EventItem, button: HTMLButtonElement) => {
    origin.current = button;
    change(item);
  };
  return { order, open, close: () => change() };
}

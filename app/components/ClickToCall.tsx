"use client";

import { useLayoutEffect } from "react";
import { setGaDelivery, trackGaEvent } from "../../lib/ga-events";

function linkFromClick(target: EventTarget | null) {
  let element: Element | null = null;
  if (target instanceof Element) element = target;
  else if (target instanceof Node) element = target.parentElement;
  return element?.closest("a") ?? null;
}

export function ClickToCall({ gtmOnly }: { gtmOnly: boolean }) {
  useLayoutEffect(() => {
    setGaDelivery(gtmOnly);
  }, [gtmOnly]);

  useLayoutEffect(() => {
    function onClick(event: MouseEvent) {
      const link = linkFromClick(event.target);
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      if (href.slice(0, 4).toLowerCase() !== "tel:") return;
      trackGaEvent("click_to_call", { method: "tel" });
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
